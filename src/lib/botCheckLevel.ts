/**
 * The stronger check, billed per send: the robots that found our forms run our pages like a
 * browser does, and the free one only stops those that cannot (owner, 2027-01-02). The browser
 * and our server must ask for the same one, or everyone is refused.
 */
export const BOT_CHECK_LEVEL = 'deepAnalysis';
