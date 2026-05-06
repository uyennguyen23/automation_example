describe('Test 0: Homepage', () => {
  it('should have the correct page title', () => {
    cy.visit('/')
      .title()
      .should('eq', 'Live Strats! by Liquidaty');
  });
});
