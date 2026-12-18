<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Charger ce fichier depuis routes/api.php dans le projet Laravel existant.
Route::get('/volt-relais/estimation', function (Request $request) {
    $input = $request->validate([
        'model' => ['required','integer','min:1'],
        'mode' => ['required','in:location,achat'],
        'days' => ['required_if:mode,location','integer','between:1,365'],
    ]);
    $file = config('services.volt_relais.stock') ?: base_path('../src/data/stock.json');
    abort_unless(is_readable($file), 503, 'Grille tarifaire indisponible');
    $items = json_decode(file_get_contents($file), true, 512, JSON_THROW_ON_ERROR);
    $offer = collect($items)->firstWhere('id', (int) $input['model']);
    abort_unless($offer, 404, 'Modèle absent du catalogue');
    $total = $input['mode'] === 'achat' ? $offer['sale'] : $offer['daily'] * (int) $input['days'];
    return response()->json([
        'model' => $offer['id'], 'amount' => $total, 'currency' => 'XAF',
        'demo' => true, 'fleet' => $offer['fleet']
    ])->header('Cache-Control', 'no-store');
});
