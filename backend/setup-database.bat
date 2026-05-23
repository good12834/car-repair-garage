@echo off
echo Setting up Car Repair Garage Database...
echo.

set mysqlpass=root

echo Creating database and importing schema...
"C:\MAMP\bin\mysql\bin\mysql.exe" -u root -p%mysqlpass% -P 3306 -h localhost -e "CREATE DATABASE IF NOT EXISTS car_garage;"

echo Importing schema...
"C:\MAMP\bin\mysql\bin\mysql.exe" -u root -p%mysqlpass% -P 3306 -h localhost car_garage < database\schema.sql

echo Importing seed data...
"C:\MAMP\bin\mysql\bin\mysql.exe" -u root -p%mysqlpass% -P 3306 -h localhost car_garage < database\seed.sql
echo Verifying database setup...
"C:\MAMP\bin\mysql\bin\mysql.exe" -u root -p%mysqlpass% -P 3306 -h localhost -e "USE car_garage; SHOW TABLES;"

echo.
echo Database setup completed!
echo.
pause