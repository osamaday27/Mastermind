<?php

namespace App\Enums;

use Filament\Support\Contracts\HasLabel;

/** Taxonomy groups for catalog filter tags. */
enum TagType: string implements HasLabel
{
    case Brand = 'brand';
    case Feature = 'feature';
    case Platform = 'platform';

    public function getLabel(): string
    {
        return match ($this) {
            self::Brand => 'Brand',
            self::Feature => 'Feature',
            self::Platform => 'Platform',
        };
    }
}
