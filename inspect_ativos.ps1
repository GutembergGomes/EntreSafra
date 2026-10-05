$sourcePath = 'C:\Users\gutem\Downloads\ATIVOS AGRICOLA 22 07 2026.xls'
$outputPath = Join-Path $PSScriptRoot 'ativos_agricola_raw.json'
$excel = $null
$workbook = $null
try {
    $excel = New-Object -ComObject Excel.Application
    $excel.Visible = $false
    $excel.DisplayAlerts = $false
    $workbook = $excel.Workbooks.Open($sourcePath, 0, $true)
    $result = @()
    foreach ($sheet in $workbook.Worksheets) {
        $used = $sheet.UsedRange
        $values = $used.Value2
        $rows = @()
        if ($values -is [System.Array]) {
            for ($r = 1; $r -le $used.Rows.Count; $r++) {
                $row = @()
                for ($c = 1; $c -le $used.Columns.Count; $c++) {
                    $row += $values[$r, $c]
                }
                $rows += ,$row
            }
        } elseif ($null -ne $values) {
            $rows += ,@($values)
        }
        $result += [ordered]@{
            name = $sheet.Name
            startRow = $used.Row
            startColumn = $used.Column
            rowCount = $used.Rows.Count
            columnCount = $used.Columns.Count
            rows = $rows
        }
    }
    $result | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath $outputPath -Encoding utf8
    Write-Output $outputPath
}
finally {
    if ($workbook) { $workbook.Close($false) }
    if ($excel) { $excel.Quit() }
    if ($workbook) { [void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($workbook) }
    if ($excel) { [void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel) }
    [GC]::Collect()
    [GC]::WaitForPendingFinalizers()
}
