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
    
    renderCalculator();
    renderSales();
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
            <td>${item.count}</td>
            <td>${totalItem.toLocaleString()}</td>
            <td>${item.type}</td>
        `;
        tbody.appendChild(tr);
    });
    
    const totalGems = packs * COST_PER_PACK;
    
    // Add Total Tools Row
    const toolsRow = document.createElement('tr');
    toolsRow.classList.add('total-row');
    toolsRow.innerHTML = `
        <td colspan="2" style="text-align: right">Total Tools</td>
        <td>${totalTools.toLocaleString()}</td>
        <td></td>
    `;
    tbody.appendChild(toolsRow);
    
    // Add Total Gems Row
    const gemsRow = document.createElement('tr');
    gemsRow.classList.add('gems-row');
    gemsRow.innerHTML = `
        <td colspan="2" style="text-align: right; color: #fff;">💎 Total Gems Cost</td>
        <td>${totalGems.toLocaleString()}</td>
        <td></td>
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

function addSale() {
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
    
    const newSale = {
        id: editId ? editId : Date.now(),
        status,
        pack,
        world,
        buyTotalWl,
        sellTotalWl,
        taxTotalWl
    };
    
    if (editId) {
        const index = salesData.findIndex(s => s.id === editId);
        if (index !== -1) salesData[index] = newSale;
        editId = null;
        document.getElementById('addSaleBtn').textContent = 'Save Record';
    } else {
        salesData.push(newSale);
    }
    
    saveSales();
    renderSales();
    
    // Clear inputs
    document.getElementById('saleWorld').value = '';
    ['buyBgl', 'buyDl', 'buyWl', 'sellBgl', 'sellDl', 'sellWl', 'taxDl', 'taxWl'].forEach(id => {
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

    document.getElementById('addSaleBtn').textContent = 'Update Record';
    document.querySelector('.add-sale-form').scrollIntoView({ behavior: 'smooth' });
}

function deleteSale(id) {
    if(confirm("Are you sure you want to delete this record?")) {
        salesData = salesData.filter(s => s.id !== id);
        saveSales();
        renderSales();
    }
}

function saveSales() {
    localStorage.setItem('profitLedgerSales', JSON.stringify(salesData));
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
            <td>${statusBadge}</td>
            <td>${sale.pack}</td>
            <td>${sale.world}</td>
            <td>${buyRate}</td>
            <td>${formatCurrency(buyWl)}</td>
            <td>${sale.status === 'Sold' ? formatCurrency(sellWl) : '-'}</td>
            <td><strong>${sale.status === 'Sold' ? sellRate : '-'}</strong></td>
            <td>${taxWl > 0 ? formatCurrency(taxWl) : '-'}</td>
            <td class="${profitClass}">${sale.status === 'Sold' ? formatCurrency(profitWl) : '-'}</td>
            <td>
                <button class="btn btn-edit" onclick="editSale(${sale.id})">Edit</button>
                <button class="btn btn-danger" onclick="deleteSale(${sale.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

document.addEventListener('DOMContentLoaded', init);
