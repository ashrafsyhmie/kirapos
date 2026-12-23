<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Authentication
    |--------------------------------------------------------------------------
    */
    'auth' => [
        'login' => 'Berjaya masuk.',
        'logout' => 'Berjaya keluar.',
        'failed' => 'Email atau password salah.',
        'throttle' => 'Terlalu banyak percobaan masuk. Sila coba lagi dalam :seconds detik.',
        'password_reset_link_sent' => 'Link reset password telah dikirim ke email Anda.',
        'reset' => 'Password Anda telah direset.',
        'confirm_password' => 'Password yang Anda masukkan salah.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - General
    |--------------------------------------------------------------------------
    */
    'general' => [
        'created' => 'Data berjaya dibuat.',
        'updated' => 'Data berjaya dikemas kini.',
        'deleted' => 'Data berjaya dipadam.',
        'saved' => 'Data berjaya disimpan.',
        'error' => 'Terjadi kesalahan. Sila coba lagi.',
        'not_found' => 'Data tidak ditemui.',
        'required' => 'Field ini wajib diisi.',
        'success' => 'Operasi berjaya.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Products
    |--------------------------------------------------------------------------
    */
    'products' => [
        'created' => 'Produk baru berjaya ditambahkan.',
        'updated' => 'Data produk berjaya dikemas kini.',
        'deleted' => 'Produk berjaya dipadam.',
        'not_found' => 'Produk tidak ditemui.',
        'import_success' => 'Import produk berjaya. :count produk diimpor.',
        'import_error' => 'Gagal import produk. Sila periksa format file.',
        'export_success' => 'Export produk berjaya.',
        'barcode_generated' => 'Barcode berjaya di-generate.',
        'stock_insufficient' => 'Stok tidak mencukupi.',
        'min_stock_reached' => 'Stok minimum tercapai.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Categories
    |--------------------------------------------------------------------------
    */
    'categories' => [
        'created' => 'Kategori berjaya ditambahkan.',
        'updated' => 'Kategori berjaya dikemas kini.',
        'deleted' => 'Kategori berjaya dipadam.',
        'not_found' => 'Kategori tidak ditemui.',
        'has_products' => 'Kategori tidak dapat dipadam kerana masih memiliki produk.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Customers
    |--------------------------------------------------------------------------
    */
    'customers' => [
        'created' => 'Pelanggan berjaya ditambahkan.',
        'updated' => 'Data pelanggan berjaya dikemas kini.',
        'deleted' => 'Pelanggan berjaya dipadam.',
        'not_found' => 'Pelanggan tidak ditemui.',
        'import_success' => 'Import pelanggan berjaya.',
        'import_error' => 'Gagal import pelanggan.',
        'segments_synced' => 'Segment manual pelanggan berjaya dikemas kini.',
        'upgraded_to_member' => 'Pelanggan berjaya ditingkatkan menjadi member.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Suppliers
    |--------------------------------------------------------------------------
    */
    'suppliers' => [
        'created' => 'Supplier berjaya ditambahkan.',
        'updated' => 'Data supplier berjaya dikemas kini.',
        'deleted' => 'Supplier berjaya dipadam.',
        'not_found' => 'Supplier tidak ditemui.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Transactions
    |--------------------------------------------------------------------------
    */
    'transactions' => [
        'created' => 'Transaksi berjaya disimpan.',
        'product_added' => 'Produk berjaya ditambahkan.',
        'product_not_found' => 'Produk tidak ditemui.',
        'stock_insufficient' => 'Stok tidak mencukupi.',
        'cart_empty' => 'Troli kosong.',
        'hold_success' => 'Transaksi ditahan: :label',
        'resume_success' => 'Transaksi dilanjutkan.',
        'hold_cleared' => 'Transaksi ditahan berjaya dipadam.',
        'hold_not_found' => 'Transaksi ditahan tidak ditemui.',
        'active_cart_exists' => 'Selesaikan atau tahan transaksi aktif terlebih dahulu.',
        'pending_approval' => 'Transaksi menunggu approval supervisor.',
        'payment_confirmed' => 'Pembayaran berjaya dikonfirmasi.',
        'already_paid' => 'Transaksi sudah dibayar.',
        'share_success' => 'Transaksi berjaya dishare.',
        'print_success' => 'Resit siap dicetak.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Sales Returns
    |--------------------------------------------------------------------------
    */
    'sales_returns' => [
        'created' => 'Retur penjualan berjaya dibuat.',
        'updated' => 'Retur penjualan berjaya dikemas kini.',
        'completed' => 'Retur penjualan berjaya diselesaikan.',
        'not_found' => 'Retur tidak ditemui.',
        'qty_exceeded' => 'Jumlah retur melebihi jumlah pembelian.',
        'already_completed' => 'Retur sudah selesai diproses.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Cashier Shifts
    |--------------------------------------------------------------------------
    */
    'cashier_shifts' => [
        'opened' => 'Shift juruwang berjaya dibuka.',
        'closed' => 'Shift juruwang berjaya ditutup.',
        'force_closed' => 'Shift juruwang dipaksa ditutup.',
        'not_found' => 'Shift tidak ditemui.',
        'already_open' => 'Anda sudah memiliki shift yang aktif.',
        'already_closed' => 'Shift sudah ditutup.',
        'no_active_shift' => 'Tiada shift aktif. Buka shift terlebih dahulu.',
        'has_held_carts' => 'Masih ada transaksi ditahan. Selesaikan terlebih dahulu.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Stock Operations
    |--------------------------------------------------------------------------
    */
    'stock' => [
        'opname_created' => 'Stock opname berjaya dibuat.',
        'opname_finalized' => 'Stock opname berjaya di-finalisasi.',
        'opname_updated' => 'Item stock opname berjaya dikemas kini.',
        'transfer_created' => 'Transfer stok berjaya dibuat.',
        'transfer_sent' => 'Transfer stok berjaya dikirim.',
        'transfer_received' => 'Transfer stok berjaya diterima.',
        'transfer_cancelled' => 'Transfer stok berjaya dibatalkan.',
        'mutation_logged' => 'Mutasi stok berjaya dicatat.',
        'insufficient_stock' => 'Stok tidak mencukupi untuk operasi ini.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Purchase Orders
    |--------------------------------------------------------------------------
    */
    'purchase_orders' => [
        'created' => 'Purchase Order berjaya dibuat.',
        'placed' => 'Purchase Order berjaya di-order.',
        'cancelled' => 'Purchase Order berjaya dibatalkan.',
        'not_found' => 'Purchase Order tidak ditemui.',
        'cannot_cancel' => 'PO tidak dapat dibatalkan pada status ini.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Goods Receiving
    |--------------------------------------------------------------------------
    */
    'goods_receivings' => [
        'created' => 'Penerimaan barang berjaya dicatat.',
        'not_found' => 'Penerimaan barang tidak ditemui.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Supplier Returns
    |--------------------------------------------------------------------------
    */
    'supplier_returns' => [
        'created' => 'Retur supplier berjaya dibuat.',
        'completed' => 'Retur supplier berjaya diselesaikan.',
        'cancelled' => 'Retur supplier berjaya dibatalkan.',
        'not_found' => 'Retur supplier tidak ditemui.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Receivables
    |--------------------------------------------------------------------------
    */
    'receivables' => [
        'payment_recorded' => 'Pembayaran akaun belum terima berjaya dicatat.',
        'partial_payment' => 'Pembayaran sebagian berjaya.',
        'fully_paid' => 'Akaun Belum Terima lunas.',
        'not_found' => 'Akaun Belum Terima tidak ditemui.',
        'collection_note_updated' => 'Catatan penagihan berjaya dikemas kini.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Payables
    |--------------------------------------------------------------------------
    */
    'payables' => [
        'created' => 'Akaun Belum Bayar supplier berjaya dicatat.',
        'payment_recorded' => 'Pembayaran akaun belum bayar berjaya dicatat.',
        'not_found' => 'Akaun Belum Bayar tidak ditemui.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Pricing Rules
    |--------------------------------------------------------------------------
    */
    'pricing_rules' => [
        'created' => 'Aturan harga berjaya dibuat.',
        'updated' => 'Aturan harga berjaya dikemas kini.',
        'deleted' => 'Aturan harga berjaya dipadam.',
        'not_found' => 'Aturan harga tidak ditemui.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Price Lists
    |--------------------------------------------------------------------------
    */
    'price_lists' => [
        'created' => 'Price list berjaya dibuat.',
        'updated' => 'Price list berjaya dikemas kini.',
        'deleted' => 'Price list berjaya dipadam.',
        'not_found' => 'Price list tidak ditemui.',
        'item_added' => 'Item price list berjaya ditambahkan.',
        'item_removed' => 'Item price list berjaya dipadam.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Customer Vouchers
    |--------------------------------------------------------------------------
    */
    'vouchers' => [
        'created' => 'Voucher berjaya dibuat.',
        'updated' => 'Voucher berjaya dikemas kini.',
        'deleted' => 'Voucher berjaya dipadam.',
        'redeemed' => 'Voucher berjaya digunakan.',
        'not_found' => 'Voucher tidak ditemui.',
        'expired' => 'Voucher sudah kadaluarsa.',
        'already_used' => 'Voucher sudah digunakan.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Customer Segments
    |--------------------------------------------------------------------------
    */
    'segments' => [
        'created' => 'Segment berjaya dibuat.',
        'updated' => 'Segment berjaya dikemas kini.',
        'deleted' => 'Segment berjaya dipadam.',
        'member_added' => 'Customer berjaya ditambahkan ke segment.',
        'member_removed' => 'Customer berjaya dipadam dari segment.',
        'not_found' => 'Segment tidak ditemui.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - CRM Campaigns
    |--------------------------------------------------------------------------
    */
    'campaigns' => [
        'created' => 'Campaign berjaya dibuat.',
        'updated' => 'Campaign berjaya dikemas kini.',
        'deleted' => 'Campaign berjaya dipadam.',
        'processed' => 'Campaign sedang diproses.',
        'cancelled' => 'Campaign berjaya dibatalkan.',
        'mark_sent' => 'Log campaign berjaya ditandai terkirim.',
        'skip' => 'Log campaign berjaya dilewati.',
        'not_found' => 'Campaign tidak ditemui.',
        'process_failed' => 'Gagal memproses campaign.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Discount Approvals
    |--------------------------------------------------------------------------
    */
    'discount_approvals' => [
        'approved' => 'Diskaun berjaya di-approve.',
        'denied' => 'Diskaun berjaya ditolak.',
        'not_found' => 'Request tidak ditemui.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Bank Accounts
    |--------------------------------------------------------------------------
    */
    'bank_accounts' => [
        'created' => 'Rekening bank berjaya ditambahkan.',
        'updated' => 'Rekening bank berjaya dikemas kini.',
        'deleted' => 'Rekening bank berjaya dipadam.',
        'toggled' => 'Status rekening berjaya dikemas kini.',
        'order_updated' => 'Urutan rekening berjaya dikemas kini.',
        'not_found' => 'Rekening bank tidak ditemui.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Warehouses
    |--------------------------------------------------------------------------
    */
    'warehouses' => [
        'created' => 'Gudang berjaya ditambahkan.',
        'updated' => 'Gudang berjaya dikemas kini.',
        'deleted' => 'Gudang berjaya dipadam.',
        'not_found' => 'Gudang tidak ditemui.',
        'has_transactions' => 'Gudang tidak dapat dipadam kerana sudah memiliki transaksi.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Settings
    |--------------------------------------------------------------------------
    */
    'settings' => [
        'saved' => 'Tetapan berjaya disimpan.',
        'payment_updated' => 'Tetapan payment berjaya dikemas kini.',
        'store_updated' => 'Profil kedai berjaya dikemas kini.',
        'printer_updated' => 'Tetapan printer berjaya disimpan.',
        'loyalty_updated' => 'Tetapan loyalty berjaya disimpan.',
        'target_updated' => 'Target penjualan berjaya dikemas kini.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - WhatsApp
    |--------------------------------------------------------------------------
    */
    'whatsapp' => [
        'test_sent' => 'Pesan test berjaya dikirim.',
        'test_failed' => 'Gagal mengirim pesan test.',
        'connected' => 'WhatsApp berjaya terhubung.',
        'disconnected' => 'WhatsApp berjaya disconnected.',
        'qr_generated' => 'QR code berjaya di-generate.',
        'start_failed' => 'Gagal memulai WhatsApp service.',
        'not_connected' => 'WhatsApp belum terhubung.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Users & Roles
    |--------------------------------------------------------------------------
    */
    'users' => [
        'created' => 'User berjaya dibuat.',
        'updated' => 'User berjaya dikemas kini.',
        'deleted' => 'User berjaya dipadam.',
        'password_changed' => 'Password berjaya diubah.',
        'not_found' => 'User tidak ditemui.',
        'cannot_delete_self' => 'Anda tidak dapat menghapus akun sendiri.',
    ],

    'roles' => [
        'created' => 'Role berjaya dibuat.',
        'updated' => 'Role berjaya dikemas kini.',
        'deleted' => 'Role berjaya dipadam.',
        'not_found' => 'Role tidak ditemui.',
        'cannot_delete_system' => 'Role sistem tidak dapat dipadam.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Audit Logs
    |--------------------------------------------------------------------------
    */
    'audit_logs' => [
        'access_denied' => 'Anda tidak memiliki izin untuk melihat audit log.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Flash Messages - Language
    |--------------------------------------------------------------------------
    */
    'language' => [
        'changed' => 'Bahasa berjaya diubah.',
        'not_found' => 'Bahasa tidak ditemui.',
    ],

    /*
    |--------------------------------------------------------------------------
    | Validation Messages
    |--------------------------------------------------------------------------
    */
    'validation' => [
        'required' => 'Field :attribute wajib diisi.',
        'email' => 'Format email tidak valid.',
        'min' => 'Field :attribute minimal :min karakter.',
        'max' => 'Field :attribute maksimal :max karakter.',
        'numeric' => 'Field :attribute harus berupa angka.',
        'unique' => 'Field :attribute sudah digunakan.',
        'exists' => 'Field :attribute tidak ditemui.',
        'date' => 'Format tarikh tidak valid.',
        'integer' => 'Field :attribute harus berupa bilangan bulat.',
        'positive' => 'Field :attribute harus bernilai positif.',
    ],
];
