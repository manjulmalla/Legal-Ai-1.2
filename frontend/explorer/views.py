from django.shortcuts import render

# Create your views here.
def explorer(request):
    return render(request, 'explorer/explorer.html')