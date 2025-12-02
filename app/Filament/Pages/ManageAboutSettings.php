<?php

namespace App\Filament\Pages;

use App\Models\AboutSetting;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Pages\Page;
use Filament\Actions\Action;
use Filament\Notifications\Notification;

class ManageAboutSettings extends Page
{
    protected static ?string $navigationIcon = 'heroicon-o-information-circle';
    protected static ?string $navigationGroup = 'Pengaturan Halaman';
    protected static ?string $navigationLabel = 'Tentang Kami';
    protected static ?int $navigationSort = 2;

    protected static string $view = 'filament.pages.manage-about-settings';

    public ?array $data = [];

    public function mount(): void
    {
        $settings = AboutSetting::firstOrNew();
        $this->form->fill($settings->attributesToArray());
    }

    public function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Tabs::make('Tentang Kami')
                    ->tabs([
                        Forms\Components\Tabs\Tab::make('Profil Pimpinan')
                            ->schema([
                                Forms\Components\FileUpload::make('leader_image')
                                    ->label('Foto Pimpinan')
                                    ->image()
                                    ->directory('about'),
                                Forms\Components\TextInput::make('leader_name')
                                    ->label('Nama Pimpinan'),
                                Forms\Components\Textarea::make('leader_message')
                                    ->label('Pesan Pimpinan')
                                    ->rows(4)
                                    ->columnSpanFull(),
                            ]),
                        Forms\Components\Tabs\Tab::make('Visi & Misi')
                            ->schema([
                                Forms\Components\Textarea::make('vision')
                                    ->label('Visi')
                                    ->rows(3)
                                    ->columnSpanFull(),
                                Forms\Components\Repeater::make('mission')
                                    ->label('Misi')
                                    ->simple(
                                        Forms\Components\TextInput::make('item')->label('Poin Misi')->required(),
                                    )
                                    ->columnSpanFull(),
                            ]),
                        Forms\Components\Tabs\Tab::make('Sejarah')
                            ->schema([
                                Forms\Components\RichEditor::make('history')
                                    ->label('Sejarah Singkat')
                                    ->columnSpanFull(),
                            ]),
                    ])->columnSpanFull(),
            ])
            ->statePath('data');
    }

    public function save(): void
    {
        $settings = AboutSetting::firstOrNew();
        $settings->fill($this->form->getState());
        $settings->save();

        Notification::make() 
            ->success()
            ->title('Berhasil disimpan')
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
