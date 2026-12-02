npm install ts-node typescript --save-dev

anc village options
vilage_name (clinic_name , project_name )

sample data request
rs village clinic project

excel export

> npm rm --save xlsx
> npm i --save https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz

run seed
npx prisma db seed -- --environment development

add dotenv for seprate env and evn local
$ npm install dotenv-cli --save-dev

$ npx dotenv -e .env.local -- npx prisma migrate dev
