/**
 * @file Toon grammar for tree-sitter
 * @author Hugo Sum
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "toon",

  rules: {
    // TODO: add the actual grammar rules
    source_file: $ => "hello"
  }
});
