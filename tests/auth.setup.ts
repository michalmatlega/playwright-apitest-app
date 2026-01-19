import { test as setup } from '@playwright/test';
// @ts-ignore
import user from '../.auth/user.json';
import * as fs from 'fs';
require('dotenv').config();

const authFile = '.auth/user.json';

setup('authentication', async({request}) => {
    const response = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
        data: {     //DATA is a BODY request, in other frameworks it would be just BODY
            "user": {"email": process.env.LOGIN, "password": process.env.PASSWORD}
        }
    });

    const responseBody = await response.json();
    process.env['ACCESS_TOKEN'] = user.origins[0].localStorage[0].value = responseBody.user.token;
    fs.writeFileSync(authFile, JSON.stringify(user));
});
