import { AGREE_URL, AGREE_CHECK_URL, AGREE_CHECK_RESPONSE_KEY } from '../../../src/utils/terms';

describe('Test 174: Terms and Agreement Flow with NGINX', () => {
  it('should not allow GET on AGREE_URL or /disagree', () => {
    cy.request({ url: AGREE_URL, failOnStatusCode: false }).its('status').should('eq', 405);
    cy.request({ url: '/disagree', failOnStatusCode: false }).its('status').should('eq', 405);
  });

  it('should initially return ' + AGREE_CHECK_RESPONSE_KEY + ': false', () => {
    cy.request(AGREE_CHECK_URL).then((resp) => {
      expect(resp.status).to.eq(200);
      expect(JSON.parse(resp.body)[AGREE_CHECK_RESPONSE_KEY]).to.be.false;
    });
  });

  it('should set ' + AGREE_CHECK_RESPONSE_KEY + ' cookie on POST ' + AGREE_URL + ' and allow /dist/', () => {
    cy.request('POST', AGREE_URL).then((resp) => {
      expect(resp.status).to.eq(204);
      expect(resp.headers['set-cookie']).to.exist;
      expect(resp.headers['set-cookie']).to.have.length(1);
      expect(resp.headers['set-cookie'][0]).to.eq(AGREE_CHECK_RESPONSE_KEY + '=yes; Path=/; HttpOnly; SameSite=Strict');
    });

    cy.request(AGREE_CHECK_URL).then((resp) => {
      expect(JSON.parse(resp.body)[AGREE_CHECK_RESPONSE_KEY]).to.be.true;
    });

    cy.request({ url: '/dist/', failOnStatusCode: false }).its('status').should('not.eq', 403);
  });

  it('should clear ' + AGREE_CHECK_RESPONSE_KEY + ' cookie on POST /disagree and block /dist/', () => {
    cy.request('POST', '/disagree').then((resp) => {
      expect(resp.status).to.eq(204);
    });

    cy.request(AGREE_CHECK_URL).then((resp) => {
      expect(JSON.parse(resp.body)[AGREE_CHECK_RESPONSE_KEY]).to.be.false;
    });

    cy.request({ url: '/dist/', failOnStatusCode: false }).its('status').should('eq', 403);
  });
});
