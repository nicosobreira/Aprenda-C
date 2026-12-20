#!/usr/bin/env bash

function msg()
{
    printf "\e[33m%s\e[0m\n" "$*"
}

if command -v markdownlint-cli2 >/dev/null; then
    msg "Formatting all markdown files ..."

    markdownlint-cli2 "**/*.md"
fi

