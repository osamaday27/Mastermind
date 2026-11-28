<?php

namespace App\Enums;

use Filament\Support\Contracts\HasColor;
use Filament\Support\Contracts\HasIcon;
use Filament\Support\Contracts\HasLabel;

/** Whether a product is a physical device or a digital good (licence, code, subscription …). */
enum ProductType: string implements HasColor, HasIcon, HasLabel
{
    case Physical = 'physical';
    case Digital = 'digital';

    public function getLabel(): string
    {
        return match ($this) {
            self::Physical => 'Electronics (physical)',
            self::Digital => 'Digital product',
        };
    }

    public function getColor(): string
    {
        return match ($this) {
            self::Physical => 'gray',
            self::Digital => 'primary',
        };
    }

    public function getIcon(): string
    {
        return match ($this) {
            self::Physical => 'heroicon-o-cpu-chip',
            self::Digital => 'heroicon-o-arrow-down-tray',
        };
    }
}
