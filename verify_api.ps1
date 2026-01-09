# verify_api.ps1
$baseUrl = "http://localhost:3000/api"

Write-Host "1. Fetching Instruments..."
$instruments = Invoke-RestMethod -Uri "$baseUrl/instruments" -Method Get
$instruments.data | Format-Table symbol, lastTradedPrice

Write-Host "`n2. Placing BUY MARKET Order (RELIANCE)..."
$body = @{
    symbol = "RELIANCE"
    quantity = 10
    transactionType = "BUY"
    orderType = "MARKET"
} | ConvertTo-Json
$order = Invoke-RestMethod -Uri "$baseUrl/orders" -Method Post -Body $body -ContentType "application/json"
Write-Host "Order Status: $($order.data.status)"

Write-Host "`n3. Placing SELL LIMIT Order (TCS - Price 4000 - Should be PLACED)..."
# TCS LTP is 3400. Sell at 4000 is above LTP, so it should NOT execute immediately if we implemented logic correctly.
# Wait, logic: Sell Limit executes if Price <= LTP. 
# If I sell at 4000 and LTP is 3400, I am asking for MORE than market. So it should NOT execute. Correct.
$body = @{
    symbol = "TCS"
    quantity = 5
    transactionType = "SELL"
    orderType = "LIMIT"
    price = 4000
} | ConvertTo-Json
$order2 = Invoke-RestMethod -Uri "$baseUrl/orders" -Method Post -Body $body -ContentType "application/json"
Write-Host "Order Status: $($order2.data.status)"

Write-Host "`n4. Fetching Portfolio..."
$portfolio = Invoke-RestMethod -Uri "$baseUrl/portfolio" -Method Get
$portfolio.data | Format-Table symbol, quantity, averagePrice

Write-Host "`n5. Fetching Trades..."
$trades = Invoke-RestMethod -Uri "$baseUrl/trades" -Method Get
$trades.data | Format-Table symbol, quantity, price, timestamp

Write-Host "`nDone."
