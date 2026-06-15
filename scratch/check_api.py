import urllib.request
import json

try:
    # Sign in as chandu@gmail.com (Team Lead, role 2)
    data = json.dumps({"username": "chandu@gmail.com", "password": "123@321"}).encode('utf-8')
    req = urllib.request.Request("http://localhost:8001/user/signin", data=data, headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req) as response:
        res = json.loads(response.read().decode('utf-8'))
        token = res.get("jwt")
        print("Signed in. Token:", token)
        
    # Get team members for team 7
    req2 = urllib.request.Request("http://localhost:8000/authservice/assignment/team/members/7", headers={'Token': token})
    with urllib.request.urlopen(req2) as response2:
        members_res = json.loads(response2.read().decode('utf-8'))
        print("\nTeam Members Response:")
        print(json.dumps(members_res, indent=2))
except Exception as e:
    print("Error:", e)
