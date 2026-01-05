describe('Fitur 3: Simulasi Checkout (E2E)', () => {

  beforeEach(() => {
    cy.visit('https://www.demoblaze.com/index.html');
  });

  // TC-005
  it('TC-005: User melakukan Checkout hingga sukses', () => {
    // 1. Pre-condition: Add Item ke Cart
    cy.contains('Samsung galaxy s6').click();
    cy.contains('Add to cart').click();
    
    // 2. Masuk ke Cart
    cy.get('#cartur').click();

    // 3. Klik Place Order
    cy.contains('button', 'Place Order').click();
    cy.wait(1000); // Tunggu modal muncul

    // 4. Isi Form Pembayaran
    cy.get('#name').type('Ari Awaludin');
    cy.get('#country').type('Indonesia');
    cy.get('#city').type('Tangsel');
    cy.get('#card').type('1234567890');
    cy.get('#month').type('12');
    cy.get('#year').type('2026');

    // 5. Klik Purchase
    cy.contains('button', 'Purchase').click();

    // 6. Assert Sukses
    cy.get('.sweet-alert').should('be.visible');
    cy.get('h2').should('contain', 'Thank you for your purchase!');
    
    // 7. Klik OK
    cy.get('.confirm').click();
  });

});