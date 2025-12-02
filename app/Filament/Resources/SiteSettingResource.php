<?php

namespace App\Filament\Resources;

use App\Filament\Resources\SiteSettingResource\Pages;
use App\Filament\Resources\SiteSettingResource\RelationManagers;
use App\Models\SiteSetting;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class SiteSettingResource extends Resource
{
    protected static ?string $model = SiteSetting::class;

    protected static ?string $navigationIcon = 'heroicon-o-cog-6-tooth';
    protected static ?string $navigationGroup = 'Pengaturan';
    protected static ?string $navigationLabel = 'Identitas Situs';
    protected static ?int $navigationSort = 100;

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Tabs::make('Pengaturan')
                    ->tabs([
                        Forms\Components\Tabs\Tab::make('Identitas Situs')
                            ->schema([
                                Forms\Components\TextInput::make('site_name')
                                    ->label('Nama Situs')
                                    ->required()
                                    ->maxLength(255),
                                Forms\Components\Textarea::make('site_description')
                                    ->label('Deskripsi Singkat')
                                    ->rows(3),
                                Forms\Components\FileUpload::make('site_logo')
                                    ->label('Logo Situs')
                                    ->image()
                                    ->directory('site-assets'),
                                Forms\Components\FileUpload::make('site_favicon')
                                    ->label('Favicon')
                                    ->image()
                                    ->directory('site-assets'),
                            ]),
                        Forms\Components\Tabs\Tab::make('Kontak & Footer')
                            ->schema([
                                Forms\Components\TextInput::make('address')
                                    ->label('Alamat Lengkap')
                                    ->maxLength(255),
                                Forms\Components\TextInput::make('phone')
                                    ->label('Nomor Telepon')
                                    ->tel()
                                    ->maxLength(255),
                                Forms\Components\TextInput::make('email')
                                    ->label('Email')
                                    ->email()
                                    ->maxLength(255),
                            ]),
                        Forms\Components\Tabs\Tab::make('Media Sosial')
                            ->schema([
                                Forms\Components\TextInput::make('instagram_link')
                                    ->label('Link Instagram')
                                    ->prefix('https://instagram.com/')
                                    ->maxLength(255),
                                Forms\Components\TextInput::make('facebook_link')
                                    ->label('Link Facebook')
                                    ->prefix('https://facebook.com/')
                                    ->maxLength(255),
                                Forms\Components\TextInput::make('youtube_link')
                                    ->label('Link Youtube')
                                    ->prefix('https://youtube.com/')
                                    ->maxLength(255),
                            ]),
                    ])->columnSpanFull(),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('site_name')
                    ->label('Nama Situs'),
                Tables\Columns\ImageColumn::make('site_logo')
                    ->label('Logo'),
                Tables\Columns\TextColumn::make('email')
                    ->label('Email'),
                Tables\Columns\TextColumn::make('updated_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                //
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
            ])
            ->bulkActions([
                // Disable bulk delete to prevent accidental deletion of the only setting
            ]);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListSiteSettings::route('/'),
            'create' => Pages\CreateSiteSetting::route('/create'),
            'edit' => Pages\EditSiteSetting::route('/{record}/edit'),
        ];
    }
}
