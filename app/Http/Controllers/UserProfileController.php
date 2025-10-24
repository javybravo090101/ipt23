<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Storage;

class UserProfileController extends Controller
{
    public function show(Request $request)
    {
        return response()->json($request->user());
    }

    public function update(Request $request)
    {
        $user = $request->user();
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
        ]);

        $user->update($data);
        return response()->json(['message' => 'Profile updated', 'user' => $user->fresh()]);
    }

    public function updatePassword(Request $request)
    {
        $user = $request->user();
        $data = $request->validate([
            'current_password' => ['required', 'string'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        if (!Hash::check($data['current_password'], $user->password)) {
            return response()->json(['message' => 'Current password is incorrect'], 422);
        }

        $user->update(['password' => Hash::make($data['password'])]);
        return response()->json(['message' => 'Password updated']);
    }

    public function uploadPhoto(Request $request)
    {
        $user = $request->user();
        $request->validate([
            'photo' => ['required', 'image', 'max:2048'],
        ]);

        $path = $request->file('photo')->store('profile_photos', 'public');
        $url = Storage::disk('public')->url($path);
        $user->update(['photo_url' => $url]);
        return response()->json(['message' => 'Photo updated', 'photo_url' => $url]);
    }

    public function uploadBackground(Request $request)
    {
        $user = $request->user();
        $request->validate([
            'background' => ['required', 'image', 'max:4096'],
        ]);

        $path = $request->file('background')->store('profile_backgrounds', 'public');
        $url = Storage::disk('public')->url($path);
        $user->update(['background_url' => $url]);
        return response()->json(['message' => 'Background updated', 'background_url' => $url]);
    }
}
