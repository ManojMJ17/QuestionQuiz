<#
.SYNOPSIS
    Posts every question in questions.json to the QuestionService via the API Gateway.

.PARAMETER JsonFile
    Path to the questions JSON file. Defaults to questions.json next to this script.

.PARAMETER BaseUrl
    Base URL of the API Gateway. Defaults to http://localhost:8765.

.EXAMPLE
    ./post_questions.ps1
    ./post_questions.ps1 -JsonFile .\questions.json -BaseUrl http://localhost:8765
#>

param(
    [string]$JsonFile = (Join-Path $PSScriptRoot "questions_v2.json"),
    [string]$BaseUrl = "http://localhost:8765"
)

$ErrorActionPreference = "Stop"

$Endpoint = "$BaseUrl/questionservice/question/add"

if (-not (Test-Path $JsonFile)) {
    Write-Error "Questions file not found: $JsonFile"
    exit 1
}

$questions = Get-Content $JsonFile -Raw | ConvertFrom-Json
$total = $questions.Count
$success = 0
$failed = 0
$failedTitles = @()

Write-Output "Posting $total questions to $Endpoint ..."
Write-Output "---------------------------------------------"

for ($i = 0; $i -lt $total; $i++) {
    $q = $questions[$i]
    $body = $q | ConvertTo-Json -Compress
    $index = $i + 1

    try {
        $response = Invoke-WebRequest -Uri $Endpoint -Method Post -Body $body -ContentType "application/json" -UseBasicParsing
        $statusCode = $response.StatusCode

        if ($statusCode -ge 200 -and $statusCode -lt 300) {
            $success++
            Write-Output ("[{0,3}/{1}] OK   ({2}) - {3}" -f $index, $total, $statusCode, $q.questionTitle)
        }
        else {
            $failed++
            $failedTitles += "$($q.questionTitle) (HTTP $statusCode)"
            Write-Output ("[{0,3}/{1}] FAIL ({2}) - {3}" -f $index, $total, $statusCode, $q.questionTitle)
        }
    }
    catch {
        $failed++
        $statusCode = $null
        if ($_.Exception.Response) {
            $statusCode = [int]$_.Exception.Response.StatusCode
        }
        $failedTitles += "$($q.questionTitle) (HTTP $statusCode - $($_.Exception.Message))"
        Write-Output ("[{0,3}/{1}] FAIL ({2}) - {3}" -f $index, $total, $statusCode, $q.questionTitle)
        Write-Output ("        Error: {0}" -f $_.Exception.Message)
    }
}

Write-Output "---------------------------------------------"
Write-Output "Done. Success: $success, Failed: $failed, Total: $total"

if ($failed -gt 0) {
    Write-Output ""
    Write-Output "Failed questions:"
    foreach ($t in $failedTitles) {
        Write-Output "  - $t"
    }
    exit 1
}
