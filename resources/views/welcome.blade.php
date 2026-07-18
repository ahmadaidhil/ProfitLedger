<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>ProfitLedger - Master Surgeon Pack</title>
    <link rel="stylesheet" href="{{ asset('css/calculator.css') }}">
</head>
<body>
    <header>
        <h1>ProfitLedger</h1>
        <p>Master Surgeon Pack Tracker</p>
    </header>

    <div class="container">
        <!-- Left Column -->
        <div class="left-column">
            
            <!-- Calculator Card -->
            <div class="card delay-1">
                <h2>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v16H4z"/><path d="M4 8h16"/><path d="M8 4v4"/><path d="M12 12v4"/><path d="M16 12v4"/></svg>
                    Pack Calculator
                </h2>
                <div class="form-group" style="margin-bottom: 1.5rem;">
                    <label>Total Packs</label>
                    <input type="number" id="packInput" value="500" min="1">
                </div>
                
                <table class="calc-table">
                <thead>
                    <tr>
                        <th>Item</th>
                        <th style="text-align: right">Per Pack</th>
                        <th style="text-align: right">Total</th>
                    </tr>
                </thead>
                <tbody id="calcBody">
                    <!-- Populated by JS -->
                </tbody>
            </table>
            </div>
            
        </div>

        <!-- Right Column -->
        <div class="right-column">
            
            <!-- Kalkulator Harga Card -->
            <div class="card delay-1">
                <h2 style="margin-bottom: 1.5rem;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/></svg>
                    Price Calculator
                </h2>
                <div class="form-row">
                    <div class="form-group" style="flex: 1;">
                        <label>Amount / Quantity</label>
                        <input type="number" id="calcInput1" placeholder="e.g., 500" step="any">
                    </div>
                    <div class="form-group" style="flex: 1;">
                        <label>Rate per Pack</label>
                        <input type="number" id="calcInput2" placeholder="e.g., 105" step="any">
                    </div>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.5rem; padding-top: 1rem; border-top: 1px solid var(--border-color);">
                    <span style="color: var(--text-secondary); font-size: 0.9rem;">Calculation Result:</span>
                    <strong id="calcResult" style="color: var(--accent-blue); font-size: 1.25rem;">-</strong>
                </div>
            </div>

            <!-- Sales Column -->
            <div class="card delay-2">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h2 style="margin-bottom: 0;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                    Sales Tracker
                </h2>
                <button id="toggleFormBtn" class="btn" style="padding: 0.5rem 1rem; font-size: 0.9rem;">+ Add New Sale</button>
            </div>
            
            <div class="add-sale-form" id="addSaleForm" style="display: none;">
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

                <!-- Buy Price -->
                <div class="form-row">
                    <div class="form-group" style="flex: 1;">
                        <label>Buy Rate (wl)</label>
                        <input type="number" id="buyRate" placeholder="Rate" step="0.1">
                    </div>
                    <div class="form-group" style="flex: 2;">
                        <label>Buy Price (Capital)</label>
                        <div class="currency-group">
                            <input type="number" id="buyBgl" placeholder="BGL" min="0">
                            <input type="number" id="buyDl" placeholder="DL" min="0">
                            <input type="number" id="buyWl" placeholder="WL" min="0">
                        </div>
                    </div>
                </div>

                <!-- Sold & Tax -->
                <div class="form-row">
                    <div class="form-group" style="flex: 1;">
                        <label>Sell Rate (wl)</label>
                        <input type="number" id="sellRate" placeholder="Rate" step="0.1">
                    </div>
                    <div class="form-group" style="flex: 2;">
                        <label>Sold For</label>
                        <div class="currency-group">
                            <input type="number" id="sellBgl" placeholder="BGL" min="0">
                            <input type="number" id="sellDl" placeholder="DL" min="0">
                            <input type="number" id="sellWl" placeholder="WL" min="0">
                        </div>
                    </div>
                </div>

                <div class="form-row form-currency-group">
                    <label>Tax GS (Optional)</label>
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
                            <th style="text-align: center">Status</th>
                            <th style="text-align: center">Pack</th>
                            <th style="text-align: center">World</th>
                            <th style="text-align: right">Buy Rate (wl)</th>
                            <th style="text-align: right">Buy Price</th>
                            <th style="text-align: right">Sold For</th>
                            <th style="text-align: right">Sell Rate (wl)</th>
                            <th style="text-align: center">Tax GS</th>
                            <th style="text-align: right">Profit</th>
                            <th style="text-align: center">Action</th>
                        </tr>
                    </thead>
                    <tbody id="salesBody">
                        <!-- Populated by JS -->
                    </tbody>
                </table>
            </div>

            <!-- Total Profit Summary -->
            <div id="profitSummary" style="display: flex; justify-content: flex-end; gap: 2rem; margin-top: 1rem; padding: 1rem 1.25rem; background: var(--bg-hover); border-radius: 10px; border: 1px solid var(--border-color);">
                <div style="text-align: right;">
                    <span style="color: var(--text-secondary); font-size: 0.8rem; display: block;">Total Tax</span>
                    <strong id="totalTax" style="font-size: 1.05rem;">-</strong>
                </div>
                <div style="text-align: right; border-left: 2px solid var(--border-color); padding-left: 2rem;">
                    <span style="color: var(--text-secondary); font-size: 0.8rem; display: block;">Total Profit</span>
                    <strong id="totalProfit" style="font-size: 1.15rem;">-</strong>
                </div>
            </div>
        </div>
        </div>
    </div>

    <script src="{{ asset('js/calculator.js') }}"></script>
</body>
</html>
