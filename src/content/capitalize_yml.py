#!/usr/bin/env python3
"""Transforma a Title Case todos los valores de texto de un archivo YAML."""

from __future__ import annotations

import argparse
from pathlib import Path
import sys
from typing import Any

import yaml


class IndentDumper(yaml.SafeDumper):
    """Dumper YAML que indenta listas anidadas con 2 espacios."""

    def increase_indent(self, flow: bool = False, indentless: bool = False) -> Any:
        return super().increase_indent(flow, False)


def capitalize_values(data: Any) -> Any:
    """Transforma recursivamente todos los valores str a Title Case."""
    if isinstance(data, dict):
        return {key: capitalize_values(value) for key, value in data.items()}
    if isinstance(data, list):
        return [capitalize_values(item) for item in data]
    if isinstance(data, str):
        return data.title()
    return data


def transform_yaml_file(input_path: Path, output_path: Path) -> None:
    """Lee un archivo YAML, capitaliza sus valores de texto y escribe el resultado."""
    raw_content = input_path.read_text(encoding="utf-8")
    documents = list(yaml.safe_load_all(raw_content))
    transformed = [capitalize_values(doc) for doc in documents]

    if not transformed:
        serialized = ""
    else:
        explicit_start = raw_content.lstrip().startswith("---")
        serialized = yaml.dump_all(
            transformed,
            Dumper=IndentDumper,
            allow_unicode=True,
            sort_keys=False,
            default_flow_style=False,
            indent=2,
            width=sys.maxsize,
            explicit_start=explicit_start,
        )

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(serialized, encoding="utf-8", newline="\n")


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description=(
            "Transforma a formato Title Case (cada palabra capitalizada) "
            "todos los valores de texto de un archivo YAML."
        )
    )
    parser.add_argument(
        "input_file",
        type=Path,
        help="Ruta del archivo YAML de entrada.",
    )
    parser.add_argument(
        "-o",
        "--output",
        type=Path,
        default=None,
        help=(
            "Ruta del archivo YAML de salida. "
            "Si se omite, sobrescribe el archivo de entrada."
        ),
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    input_path: Path = args.input_file
    output_path: Path = args.output if args.output is not None else input_path

    if not input_path.is_file():
        print(f"Error: no se encontró el archivo '{input_path}'.", file=sys.stderr)
        return 1

    try:
        transform_yaml_file(input_path, output_path)
    except yaml.YAMLError as exc:
        print(f"Error de sintaxis YAML en '{input_path}': {exc}", file=sys.stderr)
        return 1
    except OSError as exc:
        print(f"Error de lectura/escritura: {exc}", file=sys.stderr)
        return 1

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
