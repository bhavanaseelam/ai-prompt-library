from django.http import JsonResponse
from .models import Prompt
import json
import redis


# 🔹 Safe Redis connection (won't crash if Redis not running)
try:
    r = redis.Redis(host='localhost', port=6379, db=0)
    r.ping()
except:
    r = None


# 🔹 GET all prompts
def prompt_list(request):
    prompts = Prompt.objects.all()

    data = []
    for p in prompts:
        data.append({
            "id": p.id,
            "title": p.title,
            "content": p.content,
            "complexity": p.complexity,
            "created_at": str(p.created_at)
        })

    return JsonResponse(data, safe=False)


# 🔹 CREATE new prompt (POST)
def create_prompt(request):
    if request.method == "POST":
        body = json.loads(request.body)

        prompt = Prompt.objects.create(
            title=body.get("title"),
            content=body.get("content"),
            complexity=body.get("complexity")
        )

        return JsonResponse({
            "id": prompt.id,
            "message": "Prompt created successfully"
        })

    return JsonResponse({"error": "Only POST allowed"})


# 🔹 GET single prompt + view count
def prompt_detail(request, id):
    try:
        prompt = Prompt.objects.get(id=id)
    except Prompt.DoesNotExist:
        return JsonResponse({"error": "Prompt not found"}, status=404)

    key = f"prompt:{id}:views"

    # 🔹 Safe Redis usage
    if r:
        try:
            view_count = r.incr(key)
        except:
            view_count = 0
    else:
        view_count = 0

    data = {
        "id": prompt.id,
        "title": prompt.title,
        "content": prompt.content,
        "complexity": prompt.complexity,
        "view_count": view_count
    }

    return JsonResponse(data)