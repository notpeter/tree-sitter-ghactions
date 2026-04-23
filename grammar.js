/**
 * @file Parser for Github Actions Expressions
 * @author Robert Muir <rmuir@apache.org>
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

const { sharedRules } = require('./common/define-grammar');

module.exports = grammar({
  name: 'ghactions',

  supertypes: $ => [
    $._expression,
  ],

  rules: {
    source: $ => repeat(choice(
      $._actions_expression,
      $.text,
    )),

    ...sharedRules,

    // non expressions (e.g. normal string content)
    text: _ => token(repeat1(choice(
      /[^$\n]/,
      /[$][^{\n]/,
      /[$][{][^{\n]/,
    ))),
  },
});
