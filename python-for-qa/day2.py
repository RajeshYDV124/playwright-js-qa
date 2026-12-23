bug_id = 101
title = "Login button not responding on Safari"
severity = "High"
is_reproducible = True
time_to_reproduce_mins = 2.5

print(f"Bug #{bug_id}: {title}")
print(f"Severity: {severity} | Reproducible: {is_reproducible}")
print(f"Repro time: {time_to_reproduce_mins} mins")
print(type(bug_id), type(title), type(is_reproducible), type(time_to_reproduce_mins))