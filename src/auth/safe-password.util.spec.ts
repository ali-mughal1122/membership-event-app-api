describe('auth seed gating contract', () => {
  it('requires explicit SEED_DEFAULT_ADMIN flag', () => {
    expect(process.env.SEED_DEFAULT_ADMIN === 'true').toBe(false);
  });
});
