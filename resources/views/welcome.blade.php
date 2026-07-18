<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>ProfitLedger - Master Surgeon Pack</title>
    <link rel="stylesheet" href="{{ asset('css/calculator.css') }}">
</head>
<body>
    <header>
        <h1>ProfitLedger</h1>
        <p>Master Surgeon Pack Tracker</p>
    </header>

    <div class="container">
        <!-- Calculator Column -->
        <div class="card delay-1">
            <h2>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v16H4z"/><path d="M4 8h16"/><path d="M8 4v4"/><path d="M12 12v4"/><path d="M16 12v4"/></svg>
                Pack Calculator
            </h2>
            <div class="form-group">
                <label for="packInput">Jumlah Pack (Total Packs)</label>
                <input type="number" id="packInput" value="500" min="0">
            </div>
            
            <table class="calc-table">
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Per Pack</th>
                        <th>Total</th>
                        <th>Type</th>
                    </tr>
                </thead>
                <tbody id="calcBody">
                    <!-- Populated by JS -->
                </tbody>
            </table>
        </div>

        <!-- Sales Column -->
        <div class="card delay-2">
            <h2>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                Sales Tracker
            </h2>
            
            <div class="add-sale-form">
                <div class="form-row">
                    <div class="form-group">
                        <label>Status</label>
                        <select id="saleStatus">
                            <option value="Ready">Ready</option>
                            <option value="Sold">Sold</option>
                            <option value="-">-</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Pack</label>
                        <input type="number" id="salePack" placeholder="e.g. 500">
                    </div>
                    <div class="form-group">
                        <label>World</label>
                        <input type="text" id="saleWorld" placeholder="World name">
                    </div>
                </div>

                <div class="form-row form-currency-group">
                    <label>Harga Beli / Modal (Total)</label>
                    <div class="currency-inputs">
                        <input type="number" id="buyBgl" placeholder="BGL" min="0">
                        <input type="number" id="buyDl" placeholder="DL" min="0">
                        <input type="number" id="buyWl" placeholder="WL" min="0">
                    </div>
                </div>

                <div class="form-row form-currency-group">
                    <label>Terjual (Revenue) - Isi jika Status Sold</label>
                    <div class="currency-inputs">
                        <input type="number" id="sellBgl" placeholder="BGL" min="0">
                        <input type="number" id="sellDl" placeholder="DL" min="0">
                        <input type="number" id="sellWl" placeholder="WL" min="0">
                    </div>
                </div>

                <div class="form-row form-currency-group">
                    <label>Tax GS (Opsional)</label>
                    <div class="currency-inputs tax-inputs">
                        <input type="number" id="taxDl" placeholder="DL" min="0">
                        <input type="number" id="taxWl" placeholder="WL" min="0">
                    </div>
                </div>

                <button class="btn" id="addSaleBtn">Save Record</button>
            </div>

            <div class="sales-container">
                <table class="sales-table">
                    <thead>
                        <tr>
                            <th>Status</th>
                            <th>Pack</th>
                            <th>World</th>
                            <th>Buy Rate (wl)</th>
                            <th>Harga Beli</th>
                            <th>Terjual</th>
                            <th>Sell Rate (wl)</th>
                            <th>Tax GS</th>
                            <th>Profit</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody id="salesBody">
                        <!-- Populated by JS -->
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <script src="{{ asset('js/calculator.js') }}"></script>
</body>
</html>
