/**
 * @file Overrides for the filter compiler's built-in platform settings.
 *
 * The compiler already knows how to build every platform. The build passes this
 * object to `compile()` as `platformsConfigPatch`, and the compiler merges it
 * into its defaults: a field you leave out keeps the compiler's value, a field
 * you set replaces it.
 *
 * It is empty today, so platform output matches the compiler defaults exactly.
 *
 * When a platform needs different handling:
 * 1. add an entry with only the fields you want to change;
 * 2. explain why in a comment and link the upstream issue;
 * 3. delete the entry once the compiler ships the fix.
 *
 * Do not paste the compiler's full configuration here. A copy goes stale, and it
 * stops being obvious which differences are ours on purpose. The field reference
 * is README.md, "Platform Configuration".
 */
import type { PlatformsConfigPatch } from '@adguard/filters-compiler';

/**
 * Patch passed to `compile()` as its last argument.
 */
export const CUSTOM_PLATFORMS_CONFIG: PlatformsConfigPatch = {};
