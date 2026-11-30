
from fastapi import FastAPI, Query
from pathlib import Path
from typing import Annotated
import json

app = FastAPI()

with (Path(__file__).resolve().parent / "db" / "data.json").open(encoding="utf-8") as file:
    data = json.load(file)


@app.get("/view_all_data")
def get_details():
    return {"msg": "success", "data": data}

@app.post("/create")
def create(response:dict):
    if len(response)>0:
        create_id=len(data)+1
        response.update({"id":create_id})
        data.append(response)
        return {
            "msg": "Your data has been appended",
            "data": data[-1]
        }

    return {"msg": "No data received"}

@app.get("/retrive")
def retrieve(user_id: Annotated[int | None, Query()] = None):
    id_data = []

    for each in data:
        if user_id is not None and each["id"] == user_id:
            id_data.append(each)
    
    if id_data:
        return {"msg": "success", "data": id_data}

    return {"msg": "data not found", "data": []}


@app.put("/update")
def update(
    response: dict,
    user_id: Annotated[int, Query()]
):
    for each in data:
        if each["id"] == user_id:
            each["fullname"] = response["fullname"]
            each["email"] = response["email"]
            each["age"] = response["age"]
            each["city"] = response["city"]

            return {"msg": "success", "data": each}

    return {"msg": "user not found"}
