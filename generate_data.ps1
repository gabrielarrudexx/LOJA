$baseUrl = "."
$categories = @("xiaomi", "iphones", "smartwatch")
$products = @()

foreach ($category in $categories) {
    if (Test-Path "$baseUrl/img/$category") {
        $files = Get-ChildItem "$baseUrl/img/$category" -Include *.png,*.jpg,*.jpeg,*.webp -Recurse
        foreach ($file in $files) {
            # Format name: Replace underscores with spaces, remove extension
            $name = $file.BaseName -replace "_", " " -replace "-", " "
            
            # Simple pricing logic (Placeholder, user can edit this or we can extract from name if they want later)
            $price = "Consulte" 
            
            $product = @{
                id = $file.Name
                name = $name
                category = $category
                image = "img/$category/" + $file.Name
                price = $price
            }
            $products += $product
        }
    }
}

$json = $products | ConvertTo-Json -Depth 3
$jsContent = "const products = $json;"

Set-Content -Path "$baseUrl/data.js" -Value $jsContent -Encoding UTF8

Write-Host "Site atualizado com sucesso! Encontrados $($products.Count) produtos."
Start-Sleep -Seconds 3
