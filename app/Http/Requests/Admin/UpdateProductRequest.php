<?php

namespace App\Http\Requests\Admin;

use App\Enums\ProductCategory;
use App\Models\Product;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        /** @var Product $product */
        $product = $this->route('product');

        return [
            'name' => ['required', 'string', 'max:150'],
            'sku' => ['required', 'string', 'max:50', Rule::unique('products', 'sku')->ignore($product->id)],
            'category' => ['required', Rule::enum(ProductCategory::class)],
            'price' => ['required', 'numeric', 'min:1', 'max:999999'],
            'compare_at_price' => ['nullable', 'numeric', 'gt:price', 'max:999999'],
            'stock' => ['required', 'integer', 'min:0', 'max:10000'],
            'is_active' => ['boolean'],
            'is_featured' => ['boolean'],
            'image' => ['required', 'string', 'max:255'],
            'short_description' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string', 'max:5000'],
            'specs' => ['nullable', 'array'],
            'specs.motor' => ['nullable', 'string', 'max:120'],
            'specs.battery' => ['nullable', 'string', 'max:120'],
            'specs.range_km' => ['nullable', 'numeric', 'min:1', 'max:500'],
            'specs.top_speed_kmh' => ['nullable', 'numeric', 'min:1', 'max:150'],
            'specs.weight_kg' => ['nullable', 'numeric', 'min:1', 'max:200'],
            'specs.charging_time' => ['nullable', 'string', 'max:60'],
            'specs.brakes' => ['nullable', 'string', 'max:120'],
            'specs.wheel_size' => ['nullable', 'string', 'max:120'],
            'specs.frame' => ['nullable', 'string', 'max:120'],
        ];
    }
}
