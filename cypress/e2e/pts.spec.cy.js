describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://www.learnaqa.info/?utm_source=chatgpt.com')
    cy.get('.flex > [href="/dashboard/"] > .btn').click()
    cy.get(':nth-child(1) > .card-content > a > .btn').click()
    cy.get('#item-1 > .flex').drag('#drop-zone')   
    cy.get('#item-2 > .flex').drag('#drop-zone')
    cy.get('#item-3 > .flex').drag('#drop-zone')
    cy.get('#item-4 > .flex').drag('#drop-zone')
    cy.get('#droppable p', { timeout: 10000 }).should('have.text', 'Items moved:')
        })
})