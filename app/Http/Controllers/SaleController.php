<?php

namespace App\Http\Controllers;

use App\Models\Sale;
use Illuminate\Http\Request;

class SaleController extends Controller
{
    public function index()
    {
        return response()->json(Sale::orderBy('created_at', 'desc')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'status' => 'required|string',
            'pack' => 'required|integer',
            'world' => 'required|string',
            'buy_total_wl' => 'integer',
            'sell_total_wl' => 'integer',
            'tax_total_wl' => 'integer',
        ]);

        $sale = Sale::create($validated);
        return response()->json($sale, 201);
    }

    public function update(Request $request, $id)
    {
        $sale = Sale::findOrFail($id);

        $validated = $request->validate([
            'status' => 'required|string',
            'pack' => 'required|integer',
            'world' => 'required|string',
            'buy_total_wl' => 'integer',
            'sell_total_wl' => 'integer',
            'tax_total_wl' => 'integer',
        ]);

        $sale->update($validated);
        return response()->json($sale);
    }

    public function destroy($id)
    {
        $sale = Sale::findOrFail($id);
        $sale->delete();
        return response()->json(null, 204);
    }
}
