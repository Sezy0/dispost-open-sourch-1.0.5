<?php

namespace App\Rules;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;

class AlphanumericUsername implements ValidationRule
{
    /**
     * Run the validation rule.
     *
     * @param  \Closure(string, ?string=): \Illuminate\Translation\PotentiallyTranslatedString  $fail
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        // Check if value contains only letters and numbers (alphanumeric)
        if (!preg_match('/^[a-zA-Z0-9]+$/', $value)) {
            $fail('Username must only contain letters and numbers, no special characters, spaces, or symbols.');
        }
        
        // Additional length check (minimum 3 characters)
        if (strlen($value) < 3) {
            $fail('Username must be at least 3 characters long.');
        }
    }
}
