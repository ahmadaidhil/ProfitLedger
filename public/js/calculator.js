const ITEMS_BASE = [
    { name: "Surg-E", count: 5, type: "Tools", isHighlight: false },
    { name: "Surgical Antibiotics", count: 20, type: "Tools", isHighlight: false },
    { name: "Surgical Antiseptic", count: 20, type: "Tools", isHighlight: false },
    { name: "Surgical Clamp", count: 20, type: "Tools", isHighlight: false },
    { name: "Surgical Defibrillator", count: 20, type: "Tools", isHighlight: false },
    { name: "Surgical Lab Kit", count: 20, type: "Tools", isHighlight: false },
    { name: "Surgical Pins", count: 20, type: "Tools", isHighlight: false },
    { name: "Surgical Scalpel", count: 20, type: "Tools", isHighlight: false },
    { name: "Surgical Splint", count: 20, type: "Tools", isHighlight: false },
    { name: "Surgical Sponge", count: 20, type: "Tools", isHighlight: false },
    { name: "Surgical Stitches", count: 20, type: "Tools", isHighlight: true },
    { name: "Surgical Transfusion", count: 20, type: "Tools", isHighlight: false },
    { name: "Surgical Ultrasound", count: 20, type: "Tools", isHighlight: false },
    { name: "Surgical Anesthetic", count: 20, type: "Tools", isHighlight: false },
];

const COST_PER_PACK = 45000;

let salesData = JSON.parse(localStorage.getItem('profitLedgerSales')) || [];

function init() {
    document.getElementById('packInput').addEventListener('input', renderCalculator);
    document.getElementById('addSaleBtn').addEventListener('click', addSale);
    
    const toggleFormBtn = document.getElementById('toggleFormBtn');
    const addSaleForm = document.getElementById('addSaleForm');
    
    toggleFormBtn.addEventListener('click', () => {
        if (addSaleForm.style.display === 'none') {
            addSaleForm.style.display = 'flex';
            toggleFormBtn.innerHTML = 'Close Form';
            toggleFormBtn.style.backgroundColor = 'var(--border-color)';
        } else {
            addSaleForm.style.display = 'none';
            toggleFormBtn.innerHTML = '+ Add New Sale';
            toggleFormBtn.style.backgroundColor = 'var(--accent-blue)';
            if (editId) {
                editId = null;
                document.getElementById('addSaleBtn').textContent = 'Save Record';
                clearForm();
            }
        }
    });
    
    // Sync Buy Section
    document.getElementById('buyRate').addEventListener('input', function() {
        const rate = parseFloat(this.value) || 0;
        const pack = parseInt(document.getElementById('salePack').value) || 0;
        const totalWl = Math.round(rate * pack);
        if (this.value !== '') fillCurrencyInputs(totalWl, 'buyBgl', 'buyDl', 'buyWl');
    });

    const onBuyCurrencyChange = () => {
        const totalWl = getWlFromInputs('buyBgl', 'buyDl', 'buyWl');
        const pack = parseInt(document.getElementById('salePack').value) || 0;
        if (pack > 0 && totalWl > 0) {
            document.getElementById('buyRate').value = (totalWl / pack).toFixed(1);
        } else {
            document.getElementById('buyRate').value = '';
        }
    };
    ['buyBgl', 'buyDl', 'buyWl'].forEach(id => {
        document.getElementById(id).addEventListener('input', onBuyCurrencyChange);
    });

    // Sync Sell Section
    document.getElementById('sellRate').addEventListener('input', function() {
        const rate = parseFloat(this.value) || 0;
        const pack = parseInt(document.getElementById('salePack').value) || 0;
        const taxWl = getWlFromInputs(null, 'taxDl', 'taxWl');
        const totalWl = Math.max(0, Math.round(rate * pack) - taxWl);
        if (this.value !== '') fillCurrencyInputs(totalWl, 'sellBgl', 'sellDl', 'sellWl');
    });

    const onSellCurrencyChange = () => {
        const totalWl = getWlFromInputs('sellBgl', 'sellDl', 'sellWl');
        const taxWl = getWlFromInputs(null, 'taxDl', 'taxWl');
        const pack = parseInt(document.getElementById('salePack').value) || 0;
        if (pack > 0 && totalWl > 0) {
            document.getElementById('sellRate').value = ((totalWl + taxWl) / pack).toFixed(1);
        } else {
            document.getElementById('sellRate').value = '';
        }
    };
    ['sellBgl', 'sellDl', 'sellWl', 'taxDl', 'taxWl'].forEach(id => {
        document.getElementById(id).addEventListener('input', onSellCurrencyChange);
    });

    // Kalkulator Harga Custom
    const updateCustomCalc = () => {
        const val1 = parseFloat(document.getElementById('calcInput1').value) || 0;
        const val2 = parseFloat(document.getElementById('calcInput2').value) || 0;
        
        if (val1 > 0 && val2 > 0) {
            const result = Math.round(val1 * val2);
            document.getElementById('calcResult').textContent = formatCurrency(result);
        } else {
            document.getElementById('calcResult').textContent = '-';
        }
    };
    
    document.getElementById('calcInput1').addEventListener('input', updateCustomCalc);
    document.getElementById('calcInput2').addEventListener('input', updateCustomCalc);

    // Also recalculate if pack size changes
    document.getElementById('salePack').addEventListener('input', () => {
        onBuyCurrencyChange();
        onSellCurrencyChange();
    });

    renderCalculator();
    loadSales();
}

function renderCalculator() {
    const packs = parseInt(document.getElementById('packInput').value) || 0;
    const tbody = document.getElementById('calcBody');
    tbody.innerHTML = '';
    
    let totalTools = 0;
    
    ITEMS_BASE.forEach(item => {
        const totalItem = item.count * packs;
        totalTools += totalItem;
        
        const tr = document.createElement('tr');
        if (item.isHighlight) tr.classList.add('item-highlight');
        
        tr.innerHTML = `
            <td>${item.name}</td>
            <td style="text-align: right">${item.count}</td>
            <td style="text-align: right">${totalItem.toLocaleString()}</td>
        `;
        tbody.appendChild(tr);
    });
    
    const totalGems = packs * COST_PER_PACK;
    
    // Add Total Tools Row
    const toolsRow = document.createElement('tr');
    toolsRow.classList.add('total-row');
    toolsRow.innerHTML = `
        <td style="text-align: right; font-weight: 600;">Total Tools</td>
        <td></td>
        <td style="text-align: right">${totalTools.toLocaleString()}</td>
    `;
    tbody.appendChild(toolsRow);
    
    // Add Total Gems Row
    const gemsRow = document.createElement('tr');
    gemsRow.classList.add('gems-row');
    gemsRow.innerHTML = `
        <td style="text-align: right; color: #fff;">💎 Total Gems Cost</td>
        <td></td>
        <td style="text-align: right">${totalGems.toLocaleString()}</td>
    `;
    tbody.appendChild(gemsRow);
}

function parseCurrency(str) {
    if (!str || str.trim() === '-' || str.trim() === '') return 0;
    str = str.toUpperCase();
    let wl = 0;
    const bglMatch = str.match(/(\d+)\s*BGL/);
    if (bglMatch) wl += parseInt(bglMatch[1]) * 10000;
    
    const dlMatch = str.match(/(\d+)\s*DL/);
    if (dlMatch) wl += parseInt(dlMatch[1]) * 100;
    
    const wlMatch = str.match(/(\d+)\s*WL/);
    if (wlMatch) wl += parseInt(wlMatch[1]);
    
    if (!bglMatch && !dlMatch && !wlMatch && !isNaN(parseInt(str))) {
        wl += parseInt(str);
    }
    
    return wl;
}

function formatCurrency(totalWl) {
    if (totalWl === 0) return "-";
    let isNegative = totalWl < 0;
    totalWl = Math.abs(totalWl);
    
    let bgl = Math.floor(totalWl / 10000);
    let dl = Math.floor((totalWl % 10000) / 100);
    let wl = totalWl % 100;
    
    let parts = [];
    if (bgl > 0) parts.push(`${bgl} BGL`);
    if (dl > 0) parts.push(`${dl} DL`);
    if (wl > 0) parts.push(`${wl} WL`);
    
    let result = parts.length > 0 ? parts.join(" ") : "0 WL";
    return isNegative ? "-" + result : result;
}

function getWlFromInputs(bglId, dlId, wlId) {
    const bgl = bglId ? (parseInt(document.getElementById(bglId).value) || 0) : 0;
    const dl = dlId ? (parseInt(document.getElementById(dlId).value) || 0) : 0;
    const wl = wlId ? (parseInt(document.getElementById(wlId).value) || 0) : 0;
    return (bgl * 10000) + (dl * 100) + wl;
}

function fillCurrencyInputs(totalWl, bglId, dlId, wlId) {
    totalWl = totalWl || 0;
    let bgl = Math.floor(totalWl / 10000);
    let dl = Math.floor((totalWl % 10000) / 100);
    let wl = totalWl % 100;

    if (bglId) document.getElementById(bglId).value = bgl || '';
    if (dlId) document.getElementById(dlId).value = dl || '';
    if (wlId) document.getElementById(wlId).value = wl || '';
}

let editId = null;

async function addSale() {
    const status = document.getElementById('saleStatus').value;
    const pack = parseInt(document.getElementById('salePack').value) || 0;
    const world = document.getElementById('saleWorld').value;
    
    const buyTotalWl = getWlFromInputs('buyBgl', 'buyDl', 'buyWl');
    const sellTotalWl = getWlFromInputs('sellBgl', 'sellDl', 'sellWl');
    const taxTotalWl = getWlFromInputs(null, 'taxDl', 'taxWl');
    
    if (pack <= 0 || !world) {
        alert("Please enter valid Pack amount and World name.");
        return;
    }
    
    const payload = {
        status,
        pack,
        world,
        buy_total_wl: buyTotalWl,
        sell_total_wl: sellTotalWl,
        tax_total_wl: taxTotalWl
    };

    const btn = document.getElementById('addSaleBtn');
    btn.disabled = true;
    
    try {
        if (editId) {
            await fetch(`/sales/${editId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
                },
                body: JSON.stringify(payload)
            });
            
            editId = null;
            document.getElementById('addSaleBtn').textContent = 'Save Record';
            
            const addSaleForm = document.getElementById('addSaleForm');
            const toggleFormBtn = document.getElementById('toggleFormBtn');
            addSaleForm.style.display = 'none';
            toggleFormBtn.innerHTML = '+ Add New Sale';
            toggleFormBtn.style.backgroundColor = 'var(--accent-blue)';
        } else {
            await fetch('/sales', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
                },
                body: JSON.stringify(payload)
            });
        }
        
        await loadSales();
        clearForm();
    } catch (e) {
        console.error(e);
        alert("Error saving data");
    } finally {
        btn.disabled = false;
    }
}

function clearForm() {
    document.getElementById('saleWorld').value = '';
    ['buyBgl', 'buyDl', 'buyWl', 'sellBgl', 'sellDl', 'sellWl', 'taxDl', 'taxWl', 'buyRate', 'sellRate'].forEach(id => {
        const el = document.getElementById(id);
        if(el) el.value = '';
    });
}

function editSale(id) {
    const sale = salesData.find(s => s.id === id);
    if (!sale) return;

    editId = id;
    
    document.getElementById('saleStatus').value = sale.status;
    document.getElementById('salePack').value = sale.pack;
    document.getElementById('saleWorld').value = sale.world;

    fillCurrencyInputs(sale.buyTotalWl, 'buyBgl', 'buyDl', 'buyWl');
    fillCurrencyInputs(sale.sellTotalWl, 'sellBgl', 'sellDl', 'sellWl');
    fillCurrencyInputs(sale.taxTotalWl, null, 'taxDl', 'taxWl');

    const buyRate = sale.buyTotalWl > 0 ? (sale.buyTotalWl / sale.pack).toFixed(1) : '';
    document.getElementById('buyRate').value = buyRate;

    let sellRate = '';
    if (sale.sellTotalWl > 0) {
        sellRate = ((sale.sellTotalWl + sale.taxTotalWl) / sale.pack).toFixed(1);
    }
    document.getElementById('sellRate').value = sellRate;

    const addSaleForm = document.getElementById('addSaleForm');
    const toggleFormBtn = document.getElementById('toggleFormBtn');
    addSaleForm.style.display = 'flex';
    toggleFormBtn.innerHTML = 'Close Form';
    toggleFormBtn.style.backgroundColor = 'var(--border-color)';

    document.getElementById('addSaleBtn').textContent = 'Update Record';
    document.querySelector('.add-sale-form').scrollIntoView({ behavior: 'smooth' });
}

async function deleteSale(id) {
    if(confirm("Are you sure you want to delete this record?")) {
        try {
            await fetch(`/sales/${id}`, {
                method: 'DELETE',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
                }
            });
            await loadSales();
        } catch (e) {
            console.error(e);
            alert("Error deleting record");
        }
    }
}

async function loadSales() {
    try {
        const response = await fetch('/sales');
        const dbSales = await response.json();
        
        const localSaved = localStorage.getItem('profitLedgerSales');
        if (localSaved && dbSales.length === 0) {
            const localData = JSON.parse(localSaved);
            if (localData.length > 0) {
                console.log("Migrating local data to database...");
                for (let sale of localData) {
                    await fetch('/sales', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content
                        },
                        body: JSON.stringify({
                            status: sale.status,
                            pack: sale.pack,
                            world: sale.world,
                            buy_total_wl: sale.buyTotalWl || 0,
                            sell_total_wl: sale.sellTotalWl || 0,
                            tax_total_wl: sale.taxTotalWl || 0
                        })
                    });
                }
                localStorage.removeItem('profitLedgerSales');
                return loadSales(); // reload after migration
            }
        }
        
        salesData = dbSales.map(s => ({
            id: s.id,
            status: s.status,
            pack: s.pack,
            world: s.world,
            buyTotalWl: s.buy_total_wl,
            sellTotalWl: s.sell_total_wl,
            taxTotalWl: s.tax_total_wl
        }));
        
        renderSales();
    } catch (e) {
        console.error("Failed to load sales", e);
    }
}

function renderSales() {
    const tbody = document.getElementById('salesBody');
    tbody.innerHTML = '';
    
    if (salesData.length === 0) {
        tbody.innerHTML = `<tr><td colspan="10" style="text-align: center; color: var(--text-secondary);">No sales recorded yet.</td></tr>`;
        return;
    }
    
    salesData.forEach(sale => {
        // Compatibility for old data format
        let buyWl = sale.buyTotalWl || 0;
        if (!sale.buyTotalWl && sale.targetRate) buyWl = sale.pack * sale.targetRate;
        
        let sellWl = sale.sellTotalWl || 0;
        if (!sale.sellTotalWl && sale.terjualStr) sellWl = parseCurrency(sale.terjualStr);
        
        let taxWl = sale.taxTotalWl || 0;
        if (!sale.taxTotalWl && sale.taxStr) taxWl = parseCurrency(sale.taxStr);

        const buyRate = buyWl > 0 ? (buyWl / sale.pack).toFixed(1) : "-";
        
        let profitWl = 0;
        let sellRate = "-";
        
        if (sale.status === 'Sold') {
            profitWl = sellWl - buyWl;
            sellRate = sellWl > 0 ? ((sellWl + taxWl) / sale.pack).toFixed(1) : "-";
        }
        
        const tr = document.createElement('tr');
        
        let statusBadge = '';
        if (sale.status === 'Sold') statusBadge = `<span class="badge sold">Sold</span>`;
        else if (sale.status === 'Ready') statusBadge = `<span class="badge pending">Ready</span>`;
        else statusBadge = `<span class="badge pending">-</span>`;
            
        let profitClass = '';
        if (sale.status === 'Sold') {
            profitClass = profitWl > 0 ? 'profit-positive' : (profitWl < 0 ? 'profit-negative' : '');
        }
        
        tr.innerHTML = `
            <td style="text-align: center">${statusBadge}</td>
            <td style="text-align: center">${sale.pack}</td>
            <td style="text-align: center">${sale.world}</td>
            <td style="text-align: right">${buyRate}</td>
            <td style="text-align: right">${formatCurrency(buyWl)}</td>
            <td style="text-align: right">${sale.status === 'Sold' ? formatCurrency(sellWl) : '-'}</td>
            <td style="text-align: right"><strong>${sale.status === 'Sold' ? sellRate : '-'}</strong></td>
            <td style="text-align: center">${sale.status === 'Sold' && taxWl > 0 ? formatCurrency(taxWl) : '-'}</td>
            <td style="text-align: right" class="${profitClass}">${sale.status === 'Sold' ? formatCurrency(profitWl) : '-'}</td>
            <td style="text-align: center">
                <button class="btn btn-edit" onclick="editSale(${sale.id})">Edit</button>
                <button class="btn btn-danger" onclick="deleteSale(${sale.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Calculate totals
    let totalBuy = 0, totalSell = 0, totalTaxSum = 0;
    salesData.forEach(sale => {
        totalBuy += sale.buyTotalWl || 0;
        if (sale.status === 'Sold') {
            totalSell += sale.sellTotalWl || 0;
            totalTaxSum += sale.taxTotalWl || 0;
        }
    });
    const totalProfitWl = totalSell - totalBuy;

    document.getElementById('totalTax').textContent = totalTaxSum > 0 ? formatCurrency(totalTaxSum) : '-';

    const totalProfitEl = document.getElementById('totalProfit');
    if (totalBuy > 0 || totalSell > 0) {
        totalProfitEl.textContent = formatCurrency(totalProfitWl);
        totalProfitEl.className = totalProfitWl > 0 ? 'profit-positive' : (totalProfitWl < 0 ? 'profit-negative' : '');
    } else {
        totalProfitEl.textContent = '-';
        totalProfitEl.className = '';
    }
}

document.addEventListener('DOMContentLoaded', init);
