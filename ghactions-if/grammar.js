/**
 * @file Parser for Github Actions `if:` expressions, where the `${{ ... }}`
 *       wrapper is optional.
 *       See https://docs.github.com/en/actions/concepts/workflows-and-actions/expressions#about-expressions
 * @author Robert Muir <rmuir@apache.org>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

const { sharedRules } = require('../common/define-grammar');

module.exports = grammar({
  name: 'ghactions_if',

  supertypes: $ => [
    $._expression,
  ],

  rules: {
    // Inside a workflow `if:` key the `${{ ... }}` wrapper is optional, so the
    // root is a single expression (optionally wrapped).
    source: $ => choice(
      $._actions_expression,
      $._expression,
    ),

    ...sharedRules,
  },
});
