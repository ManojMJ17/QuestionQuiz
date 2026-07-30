# syntax=docker/dockerfile:1.7

############################
# Build stage
# maven:*-eclipse-temurin-21 has the full JDK + Maven, only ever used
# at build time and discarded — none of its weight ends up in the final image.
############################
FROM maven:3.9.11-eclipse-temurin-21 AS builder

WORKDIR /workspace

# Wrapper + POM copied first so the dependency layer only invalidates
# when a dependency actually changes, not on every source edit.
COPY .mvn .mvn
COPY mvnw pom.xml ./
RUN chmod +x mvnw

# BuildKit cache mount: the local Maven repo persists across builds without
# being baked into any image layer, so `go-offline` re-downloads nothing
# on rebuilds where pom.xml hasn't changed.
RUN --mount=type=cache,target=/root/.m2 \
    ./mvnw -B dependency:go-offline

COPY src src

RUN --mount=type=cache,target=/root/.m2 \
    ./mvnw -B clean package -DskipTests

# Explode the fat jar into Spring Boot's layers. The "application" layer
# ends up a *thin* jar (Main-Class + a Class-Path manifest pointing at
# lib/*.jar) — dependency jars and app code land in separate COPY layers
# below, so a source-only rebuild only re-pushes the small last layer.
RUN java -Djarmode=tools -jar target/*.jar extract --layers --destination extracted

# Build a custom JRE containing only the JDK modules this jar graph
# actually uses. jdeps runs against the real flattened classpath
# (dependency jars + application jar together) rather than the original
# fat jar — analyzing the fat jar directly is what silently produced an
# incomplete/wrong module list last time and broke the app at runtime.
# The module list is computed fresh on every build, so it can never go
# stale if a dependency is added or removed later.
RUN MODS=$(jdeps --ignore-missing-deps --recursive --multi-release 21 \
      --print-module-deps --class-path "extracted/dependencies/lib/*" \
      extracted/application/*.jar) && \
    echo "Resolved JDK modules: $MODS" && \
    jlink \
      --add-modules "$MODS" \
      --strip-debug \
      --no-header-files \
      --no-man-pages \
      --compress=zip-6 \
      --output /customjre

############################
# Runtime stage
# distroless "java-base" ships glibc + ca-certificates + tzdata and
# nothing else — no bundled JRE (we bring our own jlinked one), no shell,
# no package manager. Smaller and narrower attack surface than shipping
# a full stock JRE we then only use a fraction of the modules from.
############################
FROM gcr.io/distroless/java-base-debian12:latest AS runtime

COPY --from=builder /customjre /opt/java

WORKDIR /app

# Dependency jars (rarely change) and the thin application jar (changes
# every build) land in separate COPY layers, so a source-only rebuild
# only re-pushes/re-pulls the small last layer, not the whole dependency set.
COPY --from=builder /workspace/extracted/dependencies/ ./
COPY --from=builder /workspace/extracted/snapshot-dependencies/ ./
COPY --from=builder /workspace/extracted/application/*.jar ./app.jar

# "nonroot" (uid/gid 65532) ships built into every distroless image,
# suffixed tag or not — no /etc/passwd entry needs to exist for the JVM.
USER nonroot

EXPOSE 8081

# The extracted "application" jar is a thin jar whose manifest Class-Path
# points at ./lib/*.jar (from the dependencies layer above) — this is
# Spring Boot's own layered-jar launch model, so a plain "java -jar" is
# all that's needed; no spring-boot-loader/JarLauncher indirection.
ENTRYPOINT ["/opt/java/bin/java", "-jar", "app.jar"]
