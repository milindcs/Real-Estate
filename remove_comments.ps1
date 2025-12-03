$files = Get-ChildItem -Path 'C:\Users\Dell\Desktop\RealEstate' -Recurse -File -Include *.js,*.jsx,*.env,*.json | Where-Object { $_.FullName -notmatch '\\node_modules\\' }
foreach ($file in $files) {
    Write-Host "Processing $($file.FullName)"
    $content = Get-Content $file.FullName -Raw
    if ($null -ne $content) {
        # Remove # comments (lines starting with optional whitespace and #)
        $content = $content -replace '(?m)^\s*#.*\r?\n?', ''
        # Remove // comments
        $content = $content -replace '(?m)//.*$', ''
        # Remove /* */ blocks - using (?s) for dot to match newlines
        $content = $content -replace '(?s)/\*.*?\*/', ''
        # Remove JSX comments {/* */}
        $content = $content -replace '(?s)\{\/\*.*?\*\/\}', ''
        
        Set-Content -Path $file.FullName -Value $content
    }
}
