"""Test file for python-find-bare-except.yml
This file tests detection of bare except clauses in Python code
"""

# =============================================================================
# POSITIVE CASES - These SHOULD match (bare except)
# =============================================================================

# SHOULD MATCH: Basic bare except
try:
    risky_operation()
except:
    print("Error occurred")

# SHOULD MATCH: Bare except with pass
try:
    another_operation()
except:
    pass

# SHOULD MATCH: Bare except in function
def unsafe_function():
    try:
        dangerous_call()
    except:
        return None

# SHOULD MATCH: Bare except in loop
for item in items:
    try:
        process(item)
    except:
        continue

# SHOULD MATCH: Bare except with logging
try:
    do_something()
except:
    logging.error("Something went wrong")

# SHOULD MATCH: Nested bare except
try:
    outer_operation()
    try:
        inner_operation()
    except:
        handle_inner()
except:
    handle_outer()

# =============================================================================
# NEGATIVE CASES - These SHOULD NOT match (proper exception handling)
# =============================================================================

# SHOULD NOT MATCH: Specific exception type
try:
    value = int(user_input)
except ValueError:
    print("Invalid number")

# SHOULD NOT MATCH: Multiple specific exceptions
try:
    risky_operation()
except (ValueError, TypeError) as e:
    handle_error(e)

# SHOULD NOT MATCH: Exception base class (still better than bare)
try:
    operation()
except Exception as e:
    log_error(e)
    raise

# SHOULD NOT MATCH: Specific exception with else
try:
    result = calculate()
except ZeroDivisionError:
    result = 0
else:
    print("Success")

# SHOULD NOT MATCH: Specific exception with finally
try:
    file_operation()
except IOError as e:
    handle_io_error(e)
finally:
    cleanup()

# SHOULD NOT MATCH: Multiple except clauses
try:
    complex_operation()
except ValueError:
    handle_value_error()
except KeyError:
    handle_key_error()
except Exception as e:
    handle_generic_error(e)

# SHOULD NOT MATCH: Bare except that re-raises (acceptable pattern)
try:
    critical_operation()
except:
    cleanup()
    raise  # Re-raising is the key difference

# SHOULD NOT MATCH: Context manager (no except at all)
with open("file.txt") as f:
    data = f.read()

# SHOULD NOT MATCH: Try-finally without except
try:
    allocate_resource()
finally:
    release_resource()

# SHOULD NOT MATCH: Proper exception hierarchy
class CustomError(Exception):
    pass

try:
    raise CustomError("Something went wrong")
except CustomError as e:
    handle_custom_error(e)

# SHOULD NOT MATCH: Multiple specific exceptions with finally
try:
    network_call()
except ConnectionError:
    retry()
except TimeoutError:
    log_timeout()
finally:
    close_connection()
