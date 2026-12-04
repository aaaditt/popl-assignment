#!/bin/sh
# Replace the placeholder group number with the real one.
# Usage: sh rename_group.sh <group-number>      e.g.  sh rename_group.sh 42
# Run it once, from inside the project folder.

N="$1"
if [ -z "$N" ]; then
    echo "Usage: sh rename_group.sh <group-number>"
    exit 1
fi

OLD=999

# 1. Rename the program files
mv "group${OLD}.cpp"        "group${N}.cpp"
mv "group${OLD}.l"          "group${N}.l"
mv "group${OLD}prolog.pro"  "group${N}prolog.pro"
mv "group${OLD}.py"         "group${N}.py"

# 2. Update the names used inside the files (comments, commands, headings)
sed -i "s/group${OLD}/group${N}/g; s/Group ${OLD}/Group ${N}/g" \
    "group${N}.cpp" "group${N}.l" "group${N}prolog.pro" "group${N}.py" \
    README.md REPORT.md .gitignore

echo "Renamed to group ${N}."

# 3. Check that no old name is left behind
if grep -rn "group${OLD}\|Group ${OLD}" --exclude=rename_group.sh --exclude-dir=.git . ; then
    echo "WARNING: the lines above still use the old number."
else
    echo "Check passed: no old names left."
fi
