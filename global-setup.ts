import {test as setup} from "playwright/types/test";

import {expect, request} from "@playwright/test";
// @ts-ignore
import fs from "fs";
// @ts-ignore
import user from './.auth/user.json';

async function globalSetup() {
    const authFile = '.auth/user.json';
    const context = await request.newContext();
    const responseToken = await context.post('https://conduit-api.bondaracademy.com/api/users/login', {
        data: {     //DATA is a BODY request, in other frameworks it would be just BODY
            "user": {"email": process.env.LOGIN, "password": process.env.PASSWORD}
        }
    });

    const responseBody = await responseToken.json();
    process.env['ACCESS_TOKEN'] = user.origins[0].localStorage[0].value = responseBody.user.token;
    fs.writeFileSync(authFile, JSON.stringify(user));

    const articleResponse = await context.post('https://conduit-api.bondaracademy.com/api/articles/', {
        data: {
            "article":{"title":"Global Likes test article","description":"This is a test description","body":"This is a test body", "tagList":[]}
        },
        headers: {
            Authorization: `Token ${process.env.ACCESS_TOKEN}`
        }
    });
    expect(articleResponse.status()).toEqual(201);
    const response = await articleResponse.json();
    process.env['SLUGID'] = response.article.slug;
}

export default globalSetup;
