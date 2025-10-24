<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\Student;
use App\Models\Faculty;

class ReportsController extends Controller
{
    public function summary(Request $request)
    {
        $sy = $request->query('school_year');
        $sem = $request->query('semester');

        $studentsActive = Student::query();
        $studentsArchived = Student::onlyTrashed();
        if ($sy) { $studentsActive->where('school_year', $sy); $studentsArchived->where('school_year', $sy); }
        if ($sem) { $studentsActive->where('semester', (int)$sem); $studentsArchived->where('semester', (int)$sem); }

        $facultiesActive = Faculty::query();
        $facultiesArchived = Faculty::onlyTrashed();
        if ($sy) { $facultiesActive->where('school_year', $sy); $facultiesArchived->where('school_year', $sy); }
        if ($sem) { $facultiesActive->where('semester', (int)$sem); $facultiesArchived->where('semester', (int)$sem); }

        $studentsByDept = Student::query()
            ->when($sy, fn($q)=>$q->where('school_year', $sy))
            ->when($sem, fn($q)=>$q->where('semester', (int)$sem))
            ->select('department', DB::raw('COUNT(*) as count'))
            ->whereNotNull('department')
            ->groupBy('department')
            ->orderBy('department')
            ->get();

        $studentsByYear = Student::query()
            ->when($sy, fn($q)=>$q->where('school_year', $sy))
            ->when($sem, fn($q)=>$q->where('semester', (int)$sem))
            ->select('year_level', DB::raw('COUNT(*) as count'))
            ->groupBy('year_level')
            ->orderBy('year_level')
            ->get();

        $facultiesByDept = Faculty::query()
            ->when($sy, fn($q)=>$q->where('school_year', $sy))
            ->when($sem, fn($q)=>$q->where('semester', (int)$sem))
            ->select('department', DB::raw('COUNT(*) as count'))
            ->whereNotNull('department')
            ->groupBy('department')
            ->orderBy('department')
            ->get();

        return response()->json([
            'filters' => [ 'school_year' => $sy, 'semester' => $sem ],
            'students' => [
                'total' => $studentsActive->count(),
                'archived' => $studentsArchived->count(),
                'by_department' => $studentsByDept,
                'by_year_level' => $studentsByYear,
            ],
            'faculties' => [
                'total' => $facultiesActive->count(),
                'archived' => $facultiesArchived->count(),
                'by_department' => $facultiesByDept,
            ],
        ]);
    }
}
