<!DOCTYPE html>
<html>
<head>
    <title>Kartu Pendaftaran Santri Baru</title>
    <style>
        body {
            font-family: sans-serif;
            color: #333;
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #1A3C34;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .logo {
            width: 80px;
            height: auto;
            margin-bottom: 10px;
        }
        .title {
            font-size: 24px;
            font-weight: bold;
            color: #1A3C34;
            margin: 0;
        }
        .subtitle {
            font-size: 14px;
            color: #666;
            margin: 5px 0 0;
        }
        .card-content {
            border: 1px solid #ddd;
            padding: 20px;
            border-radius: 8px;
        }
        .row {
            margin-bottom: 15px;
        }
        .label {
            font-weight: bold;
            width: 150px;
            display: inline-block;
        }
        .value {
            display: inline-block;
        }
        .footer {
            margin-top: 50px;
            text-align: center;
            font-size: 12px;
            color: #888;
        }
        .qr-placeholder {
            text-align: center;
            margin-top: 30px;
        }
    </style>
</head>
<body>
    <div class="header">
        <!-- <img src="{{ public_path('images/logo.png') }}" class="logo" alt="Logo"> -->
        <h1 class="title">KARTU TANDA PESERTA</h1>
        <p class="subtitle">PENERIMAAN SANTRI BARU TAHUN {{ date('Y') }}</p>
    </div>

    <div class="card-content">
        <div class="row">
            <span class="label">Nomor Pendaftaran</span>
            <span class="value">: <strong>{{ $candidate->registration_number }}</strong></span>
        </div>
        <div class="row">
            <span class="label">Nama Lengkap</span>
            <span class="value">: {{ $candidate->name }}</span>
        </div>
        <div class="row">
            <span class="label">NISN</span>
            <span class="value">: {{ $candidate->nisn ?? '-' }}</span>
        </div>
        <div class="row">
            <span class="label">Asal Sekolah</span>
            <span class="value">: {{ $candidate->school_origin }}</span>
        </div>
        <div class="row">
            <span class="label">Email</span>
            <span class="value">: {{ $candidate->email }}</span>
        </div>
        <div class="row">
            <span class="label">No. Telepon</span>
            <span class="value">: {{ $candidate->phone }}</span>
        </div>
        <div class="row">
            <span class="label">Status Pembayaran</span>
            <span class="value" style="color: green; font-weight: bold;">: LUNAS</span>
        </div>

        <div class="qr-placeholder">
            <p>Simpan kartu ini sebagai bukti pendaftaran yang sah.</p>
        </div>
    </div>

    <div class="footer">
        <p>Dicetak pada: {{ date('d F Y H:i') }}</p>
        <p>Pondok Pesantren Modern</p>
    </div>
</body>
</html>
