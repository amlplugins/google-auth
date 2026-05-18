/**
 * @amlplugins/google-auth
 *
 * Thin namespaced re-export of the native google-auth-library SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Google Auth Library (OAuth2 / service accounts / JWT).
 */

import * as _sdk from "google-auth-library";
export * from "google-auth-library";
export { _sdk as sdk };
export default _sdk;
