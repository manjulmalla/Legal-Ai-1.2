from django.shortcuts import render


def personalization(request):
    return render(request, 'personalization/personalization.html')