#!/bin/bash

usage() {
    echo "Usage: $0 [--preserve-html]"
    echo
    echo "Options:"
    echo "  --preserve-html  Keep intermediate HTML files instead of deleting them"
    echo "  -h, --help       Show this help and exit"
}

PRESERVE_HTML=0

while [ $# -gt 0 ]; do
    case "$1" in
        --preserve-html)
            PRESERVE_HTML=1
            ;;
        -h|--help)
            usage
            exit 0
            ;;
        *)
            echo "Unknown option: $1" >&2
            usage >&2
            exit 1
            ;;
    esac
    shift
done

pandoc cv.md -o cv.html && pandoc cv.html -o cv.pdf
pandoc cv-short.md -o cv-short.html && pandoc cv-short.html -o cv-short.pdf

mv cv.pdf Yurii_Cherkasov_CV-cpp_java_python_sde-FULL.pdf
mv cv-short.pdf Yurii_Cherkasov_CV-cpp_java_python_sde-BRIEF.pdf

if [ "$PRESERVE_HTML" -eq 0 ]; then
    rm -f *.html
fi
