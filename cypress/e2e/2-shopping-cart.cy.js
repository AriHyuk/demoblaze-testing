describe('Fitur 2: Manajemen Keranjang Belanja', () => {

  beforeEach(() => {
    cy.visit('https://www.demoblaze.com/index.html');
  });

  // TC-003
  it('TC-003: Menambah Produk ke Keranjang (Add to Cart)', () => {
    // Step 1: Masuk ke halaman produk
    cy.contains('Nexus 6').click();

    // Step 2: Klik Add to cart
    cy.contains('Add to cart').click();

    // Step 3: Verifikasi Alert Browser
    cy.on('window:alert', (text) => {
      expect(text).to.equal('Product added.');
    });
  });

  // TC-004
  it('TC-004: Verifikasi Produk Masuk di Halaman Cart', () => {
    // Pre-condition: Kita harus add produk dulu supaya cart tidak kosong
    cy.contains('Nexus 6').click();
    cy.contains('Add to cart').click();
    
    // Act: Pindah ke menu Cart
    cy.get('#cartur').click();

    // Assert: Cek tabel
    cy.get('.success').should('contain', 'Nexus 6'); // Nama produk ada
    cy.get('#totalp').should('contain', '650');      // Total harga benar
  });

});