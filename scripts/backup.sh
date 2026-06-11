#!/bin/bash

DATE=$(date +%Y-%m-%d)

mysqldump \
-u admin \
-pBuildSmart@123 \
buildsmart \
> backup_$DATE.sql

echo "Backup Created"