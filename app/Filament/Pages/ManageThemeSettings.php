<?php

namespace App\Filament\Pages;

use App\Models\ThemeSetting;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Pages\Page;
use Filament\Actions\Action;
use Filament\Notifications\Notification;

class ManageThemeSettings extends Page
{
    protected static ?string $navigationIcon = 'heroicon-o-paint-brush';
    protected static ?string $navigationGroup = 'Pengaturan Halaman';
    protected static ?string $navigationLabel = 'Tema & Tampilan';
    protected static ?int $navigationSort = 3;

    protected static string $view = 'filament.pages.manage-theme-settings';

    public ?array $data = [];

    public function mount(): void
    {
        $settings = ThemeSetting::firstOrNew();
        $this->form->fill($settings->attributesToArray());
    }

    public function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Section::make('Warna Tema')
                    ->description('Sesuaikan warna utama website.')
                    ->schema([
                        Forms\Components\ColorPicker::make('primary_color')
                            ->label('Warna Utama (Primary)')
                            ->required(),
                        Forms\Components\ColorPicker::make('secondary_color')
                            ->label('Warna Sekunder (Secondary/Gold)')
                            ->required(),
                    ])->columns(2),

                Forms\Components\Section::make('Tipografi')
                    ->description('Pilih jenis font untuk website.')
                    ->schema([
                        Forms\Components\Select::make('font_family')
                            ->label('Jenis Font')
                            ->options([
                                'Figtree' => 'Figtree (Modern Sans)',
                                'Inter' => 'Inter (Clean Sans)',
                                'Roboto' => 'Roboto (Classic Sans)',
                                'Playfair Display' => 'Playfair Display (Elegant Serif)',
                            ])
                            ->required(),
                    ]),
            ])
            ->statePath('data');
    }

    public function save(): void
    {
        $settings = ThemeSetting::firstOrNew();
        $settings->fill($this->form->getState());
        $settings->save();

        Notification::make() 
            ->success()
            ->title('Tema berhasil disimpan')
            ->body('Perubahan akan langsung terlihat di website.')
            ->send();
    }

    protected function getFormActions(): array
    {
        return [
            Action::make('save')
                ->label('Simpan Perubahan')
                ->submit('save'),
        ];
    }
}
