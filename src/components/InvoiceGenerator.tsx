import { Download } from 'lucide-react';
import { Button } from './ui/button';
import { toast } from 'sonner@2.0.3';
import type { Pesanan } from '../lib/data';

interface InvoiceGeneratorProps {
  pesanan: Pesanan;
}

export function InvoiceGenerator({ pesanan }: InvoiceGeneratorProps) {
  const handleDownloadInvoice = () => {
    // Create invoice HTML
    const invoiceHTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Invoice #${pesanan.id} - ${pesanan.customerName}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: #f5f5f5;
      padding: 20px;
    }
    
    .container {
      max-width: 800px;
      margin: 0 auto;
      background: white;
      box-shadow: 0 0 20px rgba(0,0,0,0.1);
    }
    
    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 40px;
      text-align: center;
    }
    
    .header h1 {
      font-size: 32px;
      margin-bottom: 10px;
      font-weight: bold;
    }
    
    .header p {
      font-size: 14px;
      opacity: 0.9;
    }
    
    .invoice-info {
      display: flex;
      justify-content: space-between;
      padding: 30px 40px;
      background: #f8f9fa;
      border-bottom: 2px solid #e9ecef;
    }
    
    .invoice-info div {
      flex: 1;
    }
    
    .invoice-info h3 {
      font-size: 12px;
      color: #6c757d;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 8px;
    }
    
    .invoice-info p {
      font-size: 16px;
      color: #212529;
      margin-bottom: 5px;
    }
    
    .invoice-number {
      font-size: 24px !important;
      font-weight: bold;
      color: #667eea !important;
    }
    
    .content {
      padding: 40px;
    }
    
    .section {
      margin-bottom: 30px;
    }
    
    .section-title {
      font-size: 18px;
      color: #212529;
      margin-bottom: 15px;
      padding-bottom: 10px;
      border-bottom: 2px solid #667eea;
      font-weight: 600;
    }
    
    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    
    .info-item {
      padding: 15px;
      background: #f8f9fa;
      border-radius: 8px;
      border-left: 4px solid #667eea;
    }
    
    .info-item label {
      display: block;
      font-size: 12px;
      color: #6c757d;
      margin-bottom: 5px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .info-item p {
      font-size: 16px;
      color: #212529;
      font-weight: 500;
    }
    
    .car-info {
      background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
      padding: 20px;
      border-radius: 12px;
      border: 2px solid #667eea;
      margin-bottom: 20px;
    }
    
    .car-info h4 {
      font-size: 20px;
      color: #667eea;
      margin-bottom: 10px;
    }
    
    .car-info p {
      font-size: 14px;
      color: #495057;
      margin-bottom: 5px;
    }
    
    .price-table {
      width: 100%;
      margin-top: 20px;
      border-collapse: collapse;
    }
    
    .price-table th {
      background: #f8f9fa;
      padding: 15px;
      text-align: left;
      font-size: 14px;
      color: #6c757d;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border-bottom: 2px solid #dee2e6;
    }
    
    .price-table td {
      padding: 15px;
      border-bottom: 1px solid #e9ecef;
      font-size: 16px;
      color: #212529;
    }
    
    .price-table tr:last-child td {
      border-bottom: none;
    }
    
    .total-row {
      background: linear-gradient(135deg, #667eea15 0%, #764ba215 100%);
      font-weight: bold;
    }
    
    .total-row td {
      padding: 20px 15px !important;
      font-size: 20px !important;
      color: #667eea !important;
    }
    
    .status-badge {
      display: inline-block;
      padding: 8px 16px;
      background: #28a745;
      color: white;
      border-radius: 20px;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .footer {
      background: #f8f9fa;
      padding: 30px 40px;
      text-align: center;
      border-top: 2px solid #e9ecef;
    }
    
    .footer p {
      color: #6c757d;
      font-size: 14px;
      margin-bottom: 10px;
    }
    
    .footer strong {
      color: #667eea;
    }
    
    .thank-you {
      font-size: 18px;
      color: #667eea;
      font-weight: bold;
      margin-top: 20px;
    }
    
    @media print {
      body {
        background: white;
        padding: 0;
      }
      
      .container {
        box-shadow: none;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <!-- Header -->
    <div class="header">
      <h1>🚗 BUKTI PENYEWAAN MOBIL</h1>
      <p>Rental Sejahtera - Solusi Transportasi Terpercaya</p>
    </div>
    
    <!-- Invoice Info -->
    <div class="invoice-info">
      <div>
        <h3>Invoice</h3>
        <p class="invoice-number">#${pesanan.id.toString().padStart(5, '0')}</p>
      </div>
      <div>
        <h3>Tanggal Invoice</h3>
        <p>${new Date(pesanan.orderDate).toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        })}</p>
      </div>
      <div>
        <h3>Status</h3>
        <p><span class="status-badge">SELESAI</span></p>
      </div>
    </div>
    
    <!-- Content -->
    <div class="content">
      <!-- Customer Info -->
      <div class="section">
        <h2 class="section-title">📋 Informasi Penyewa</h2>
        <div class="info-grid">
          <div class="info-item">
            <label>Nama Lengkap</label>
            <p>${pesanan.customerName}</p>
          </div>
          <div class="info-item">
            <label>No. Telepon</label>
            <p>${pesanan.customerPhone}</p>
          </div>
        </div>
      </div>
      
      <!-- Car Info -->
      <div class="section">
        <h2 class="section-title">🚗 Informasi Mobil</h2>
        <div class="car-info">
          <h4>${pesanan.carModel}</h4>
          <p><strong>Plat Nomor:</strong> ${pesanan.carPlate}</p>
          <p><strong>Pemilik:</strong> ${pesanan.ownerName} ${pesanan.ownerType === 'rental' ? '(Rental)' : '(Mitra)'}</p>
        </div>
      </div>
      
      <!-- Rental Period -->
      <div class="section">
        <h2 class="section-title">📅 Periode Sewa</h2>
        <div class="info-grid">
          <div class="info-item">
            <label>Tanggal Mulai</label>
            <p>${new Date(pesanan.startDate).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}</p>
          </div>
          <div class="info-item">
            <label>Tanggal Selesai</label>
            <p>${new Date(pesanan.endDate).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}</p>
          </div>
          <div class="info-item">
            <label>Total Durasi</label>
            <p>${pesanan.totalDays} Hari</p>
          </div>
          <div class="info-item">
            <label>Harga Per Hari</label>
            <p>Rp ${pesanan.pricePerDay.toLocaleString('id-ID')}</p>
          </div>
        </div>
      </div>
      
      <!-- Price Breakdown -->
      <div class="section">
        <h2 class="section-title">💰 Rincian Pembayaran</h2>
        <table class="price-table">
          <thead>
            <tr>
              <th>Deskripsi</th>
              <th style="text-align: center;">Jumlah</th>
              <th style="text-align: right;">Harga</th>
              <th style="text-align: right;">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sewa Mobil ${pesanan.carModel}</td>
              <td style="text-align: center;">${pesanan.totalDays} hari</td>
              <td style="text-align: right;">Rp ${pesanan.pricePerDay.toLocaleString('id-ID')}</td>
              <td style="text-align: right;">Rp ${pesanan.totalPrice.toLocaleString('id-ID')}</td>
            </tr>
            <tr class="total-row">
              <td colspan="3" style="text-align: right;"><strong>TOTAL PEMBAYARAN</strong></td>
              <td style="text-align: right;"><strong>Rp ${pesanan.totalPrice.toLocaleString('id-ID')}</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    
    <!-- Footer -->
    <div class="footer">
      <p><strong>Rental Sejahtera</strong></p>
      <p>Jl. Raya Rental No. 123, Jakarta Selatan</p>
      <p>Telp: (021) 1234-5678 | Email: info@rentalsejahtera.com</p>
      <p class="thank-you">✨ Terima kasih telah menggunakan layanan kami! ✨</p>
      <p style="margin-top: 20px; font-size: 12px; color: #adb5bd;">
        Dokumen ini dibuat secara otomatis oleh sistem pada ${new Date().toLocaleString('id-ID')}
      </p>
    </div>
  </div>
</body>
</html>
    `;

    // Create blob and download
    const blob = new Blob([invoiceHTML], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Invoice_${pesanan.id}_${pesanan.customerName.replace(/\s+/g, '_')}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success('Bukti sewa berhasil didownload!');
  };

  const handlePrintInvoice = () => {
    // Create invoice HTML in new window for printing
    const invoiceHTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Invoice #${pesanan.id} - ${pesanan.customerName}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: white;
      padding: 20px;
    }
    
    .container {
      max-width: 800px;
      margin: 0 auto;
    }
    
    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 40px;
      text-align: center;
      margin-bottom: 30px;
    }
    
    .header h1 {
      font-size: 32px;
      margin-bottom: 10px;
    }
    
    .header p {
      font-size: 14px;
      opacity: 0.9;
    }
    
    .invoice-info {
      display: flex;
      justify-content: space-between;
      padding: 20px;
      background: #f8f9fa;
      margin-bottom: 30px;
      border: 2px solid #dee2e6;
    }
    
    .invoice-info div h3 {
      font-size: 12px;
      color: #6c757d;
      text-transform: uppercase;
      margin-bottom: 8px;
    }
    
    .invoice-info div p {
      font-size: 16px;
      color: #212529;
    }
    
    .invoice-number {
      font-size: 24px !important;
      font-weight: bold;
      color: #667eea !important;
    }
    
    .section {
      margin-bottom: 30px;
      page-break-inside: avoid;
    }
    
    .section-title {
      font-size: 18px;
      color: #212529;
      margin-bottom: 15px;
      padding-bottom: 10px;
      border-bottom: 2px solid #667eea;
    }
    
    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
      margin-top: 15px;
    }
    
    .info-item {
      padding: 15px;
      background: #f8f9fa;
      border-left: 4px solid #667eea;
    }
    
    .info-item label {
      display: block;
      font-size: 11px;
      color: #6c757d;
      margin-bottom: 5px;
      text-transform: uppercase;
    }
    
    .info-item p {
      font-size: 15px;
      color: #212529;
      font-weight: 500;
    }
    
    .car-info {
      background: #f8f9fa;
      padding: 20px;
      border: 2px solid #667eea;
      margin-top: 15px;
    }
    
    .car-info h4 {
      font-size: 20px;
      color: #667eea;
      margin-bottom: 10px;
    }
    
    .price-table {
      width: 100%;
      margin-top: 15px;
      border-collapse: collapse;
      border: 1px solid #dee2e6;
    }
    
    .price-table th {
      background: #f8f9fa;
      padding: 12px;
      text-align: left;
      font-size: 12px;
      color: #6c757d;
      text-transform: uppercase;
      border: 1px solid #dee2e6;
    }
    
    .price-table td {
      padding: 12px;
      border: 1px solid #dee2e6;
      font-size: 14px;
    }
    
    .total-row {
      background: #f8f9fa;
      font-weight: bold;
    }
    
    .total-row td {
      padding: 15px 12px !important;
      font-size: 16px !important;
      color: #667eea !important;
    }
    
    .footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 2px solid #dee2e6;
      text-align: center;
    }
    
    .footer p {
      color: #6c757d;
      font-size: 13px;
      margin-bottom: 8px;
    }
    
    @media print {
      body {
        padding: 0;
      }
      
      .no-print {
        display: none;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🚗 BUKTI PENYEWAAN MOBIL</h1>
      <p>Rental Sejahtera - Solusi Transportasi Terpercaya</p>
    </div>
    
    <div class="invoice-info">
      <div>
        <h3>Invoice</h3>
        <p class="invoice-number">#${pesanan.id.toString().padStart(5, '0')}</p>
      </div>
      <div>
        <h3>Tanggal Invoice</h3>
        <p>${new Date(pesanan.orderDate).toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        })}</p>
      </div>
      <div>
        <h3>Status</h3>
        <p style="color: #28a745; font-weight: bold;">SELESAI</p>
      </div>
    </div>
    
    <div class="section">
      <h2 class="section-title">📋 Informasi Penyewa</h2>
      <div class="info-grid">
        <div class="info-item">
          <label>Nama Lengkap</label>
          <p>${pesanan.customerName}</p>
        </div>
        <div class="info-item">
          <label>No. Telepon</label>
          <p>${pesanan.customerPhone}</p>
        </div>
      </div>
    </div>
    
    <div class="section">
      <h2 class="section-title">🚗 Informasi Mobil</h2>
      <div class="car-info">
        <h4>${pesanan.carModel}</h4>
        <p><strong>Plat Nomor:</strong> ${pesanan.carPlate}</p>
        <p><strong>Pemilik:</strong> ${pesanan.ownerName}</p>
      </div>
    </div>
    
    <div class="section">
      <h2 class="section-title">📅 Periode Sewa</h2>
      <div class="info-grid">
        <div class="info-item">
          <label>Tanggal Mulai</label>
          <p>${new Date(pesanan.startDate).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          })}</p>
        </div>
        <div class="info-item">
          <label>Tanggal Selesai</label>
          <p>${new Date(pesanan.endDate).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          })}</p>
        </div>
        <div class="info-item">
          <label>Total Durasi</label>
          <p>${pesanan.totalDays} Hari</p>
        </div>
        <div class="info-item">
          <label>Harga Per Hari</label>
          <p>Rp ${pesanan.pricePerDay.toLocaleString('id-ID')}</p>
        </div>
      </div>
    </div>
    
    <div class="section">
      <h2 class="section-title">💰 Rincian Pembayaran</h2>
      <table class="price-table">
        <thead>
          <tr>
            <th>Deskripsi</th>
            <th style="text-align: center;">Jumlah</th>
            <th style="text-align: right;">Harga</th>
            <th style="text-align: right;">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Sewa Mobil ${pesanan.carModel}</td>
            <td style="text-align: center;">${pesanan.totalDays} hari</td>
            <td style="text-align: right;">Rp ${pesanan.pricePerDay.toLocaleString('id-ID')}</td>
            <td style="text-align: right;">Rp ${pesanan.totalPrice.toLocaleString('id-ID')}</td>
          </tr>
          <tr class="total-row">
            <td colspan="3" style="text-align: right;"><strong>TOTAL PEMBAYARAN</strong></td>
            <td style="text-align: right;"><strong>Rp ${pesanan.totalPrice.toLocaleString('id-ID')}</strong></td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <div class="footer">
      <p><strong>Rental Sejahtera</strong></p>
      <p>Jl. Raya Rental No. 123, Jakarta Selatan</p>
      <p>Telp: (021) 1234-5678 | Email: info@rentalsejahtera.com</p>
      <p style="margin-top: 15px; font-weight: bold; color: #667eea;">✨ Terima kasih telah menggunakan layanan kami! ✨</p>
    </div>
  </div>
  
  <script>
    window.onload = function() {
      window.print();
    };
  </script>
</body>
</html>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(invoiceHTML);
      printWindow.document.close();
      toast.success('Membuka preview print...');
    }
  };

  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        size="sm"
        className="flex-1 border-purple-200 text-purple-600 hover:bg-purple-50"
        onClick={handleDownloadInvoice}
      >
        <Download className="size-4 mr-1" />
        Download Bukti
      </Button>
      <Button
        variant="outline"
        size="sm"
        className="flex-1 border-blue-200 text-blue-600 hover:bg-blue-50"
        onClick={handlePrintInvoice}
      >
        <Download className="size-4 mr-1" />
        Print
      </Button>
    </div>
  );
}
