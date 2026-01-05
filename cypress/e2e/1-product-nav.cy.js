describe('Fitur 1: Navigasi & Detail Produk', () => {

  beforeEach(() => {
    // Buka website sebelum setiap test
    cy.visit('https://www.demoblaze.com/index.html');
  });

  // TC-001
  it('TC-001: Verifikasi Filter Kategori Monitors', () => {
    // Act: Klik kategori Monitors
    cy.contains('a', 'Monitors').click();

    // Assert: Pastikan produk yang muncul sesuai
    cy.wait(1000); // Tunggu loading
    cy.get('.card-title').should('contain', 'Apple monitor 24');
    cy.get('.card-title').should('not.contain', 'Samsung galaxy s6'); // Pastikan HP tidak muncul
  });

  // TC-002
  it('TC-002: Validasi Halaman Detail Produk (Nexus 6)', () => {
    // Act: Klik produk Nexus 6
    cy.contains('Nexus 6').click();

    // Assert: Cek Judul dan Harga
    cy.get('.name').should('have.text', 'Nexus 6');
    cy.get('.price-container').should('contain', '$650');
  });

});