export type PassportStrategyReturnType = {
  access_token: string;
  refresh_token: string;
  user?: { name: string; profile_picture: string };
};

export type GoogleOAuth2Profile = {
  /** unique per google account */
  id: string;
  /** full name */
  displayName: string;
  name: {
    /** last name */
    familyName: string;
    /** first name */
    givenName: string;
  };
  emails: {
    /** email */
    value: string;
    verified: boolean;
  }[];
  photos: {
    /** profile picture url */
    value: string;
  }[];
  provider: 'google';
  /**  stringified {@link GoogleOAuth2Profile._json} */
  _raw: string; //
  _json: {
    /** same {@link GoogleOAuth2Profile.id */
    sub: string;
    /** full name */
    name: string;
    /** first name */
    given_name: string;
    /** last name */
    family_name: string;
    /** profile picture url */
    picture: string;
    email: string;
    email_verified: boolean;
  };
};
