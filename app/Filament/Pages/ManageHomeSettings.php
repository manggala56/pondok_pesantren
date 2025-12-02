<?php

namespace App\Filament\Pages;

use App\Models\HomeSetting;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Pages\Page;
use Filament\Actions\Action;
use Filament\Notifications\Notification;

class ManageHomeSettings extends Page
{
    protected static ?string $navigationIcon = 'heroicon-o-home';
    protected static ?string $navigationGroup = 'Pengaturan Halaman';
    protected static ?string $navigationLabel = 'Beranda';
    protected static ?int $navigationSort = 1;

    protected static string $view = 'filament.pages.manage-home-settings';

    public ?array $data = [];

    public function mount(): void
    {
        $settings = HomeSetting::firstOrNew();
        $this->form->fill($settings->attributesToArray());
    }

    public function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Tabs::make('Beranda')
                    ->tabs([
                        Forms\Components\Tabs\Tab::make('Sambutan')
                            ->schema([
                                Forms\Components\TextInput::make('welcome_title')
                                    ->label('Judul Sambutan')
                                    ->required(),
                                Forms\Components\Textarea::make('welcome_description')
                                    ->label('Isi Sambutan')
                                    ->rows(4),
                                Forms\Components\FileUpload::make('welcome_image')
                                    ->label('Foto Pimpinan')
                                    ->image()
                                    ->directory('home'),
                                Forms\Components\TextInput::make('leader_name')
                                    ->label('Nama Pimpinan'),
                                Forms\Components\TextInput::make('leader_role')
                                    ->label('Jabatan'),
                            ]),
                        Forms\Components\Tabs\Tab::make('Keunggulan')
                            ->schema([
                                Forms\Components\Repeater::make('features')
                                    ->label('Daftar Keunggulan')
                                    ->schema([
                                        Forms\Components\TextInput::make('title')->label('Judul')->required(),
                                        Forms\Components\Textarea::make('desc')->label('Deskripsi'),
                                        Forms\Components\TextInput::make('icon')->label('Icon (Lucide Name)'),
                                    ])
                                    ->columnSpanFull(),
                            ]),
                        Forms\Components\Tabs\Tab::make('Video & CTA')
                            ->schema([
                                Forms\Components\TextInput::make('video_title')->label('Judul Video'),
                                Forms\Components\TextInput::make('video_subtitle')->label('Subjudul Video'),
                                Forms\Components\TextInput::make('video_url')->label('Link Video (YouTube)'),
                                Forms\Components\FileUpload::make('video_bg')->label('Background Video')->image()->directory('home'),
                                
                                Forms\Components\Section::make('Call to Action')
                                    ->schema([
                                        Forms\Components\TextInput::make('cta_title')->label('Judul CTA'),
                                        Forms\Components\Textarea::make('cta_desc')->label('Deskripsi CTA'),
                                    ]),
                            ]),
                    ])->columnSpanFull(),
            ])
            ->statePath('data');
    }

    public function save(): void
    {
        $settings = HomeSetting::firstOrNew();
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
