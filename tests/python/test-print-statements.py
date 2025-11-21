"""Test file for python-find-print-statements.yml
This file tests detection of print() statements in Python code
"""

# =============================================================================
# POSITIVE CASES - These SHOULD match
# =============================================================================

# SHOULD MATCH: Basic print statement
print("Hello, World!")

# SHOULD MATCH: Print with variable
user_name = "Alice"
print(user_name)

# SHOULD MATCH: Print with f-string
value = 42
print(f"The value is: {value}")

# SHOULD MATCH: Print with multiple arguments
print("User:", user_name, "Value:", value)

# SHOULD MATCH: Print in function
def debug_function(data):
    print(f"Debug: {data}")
    return data

# SHOULD MATCH: Print in conditional
if True:
    print("Condition is true")

# SHOULD MATCH: Print in loop
for i in range(3):
    print(f"Iteration {i}")

# SHOULD MATCH: Print with sep and end parameters
print("Line 1", "Line 2", sep=" | ", end="\n\n")

# SHOULD MATCH: Print to stdout (default)
import sys
print("To stdout", file=sys.stdout)

# SHOULD MATCH: Print in class method
class MyClass:
    def debug(self):
        print("Debug from class")

# SHOULD MATCH: Print in lambda (unusual but possible)
debug_lambda = lambda x: print(f"Lambda: {x}")

# =============================================================================
# NEGATIVE CASES - These SHOULD NOT match
# =============================================================================

# SHOULD NOT MATCH: Logging instead of print
import logging
logging.info("This is proper logging")
logger = logging.getLogger(__name__)
logger.debug("Debug message")

# SHOULD NOT MATCH: Write to file (not print to console)
with open("output.txt", "w") as f:
    f.write("This is not print()\n")

# SHOULD NOT MATCH: Custom print function
def print_to_log(message):
    """Not the built-in print"""
    logging.info(message)

print_to_log("Using custom function")

# SHOULD NOT MATCH: Comment mentioning print
# Use print() for debugging

# SHOULD NOT MATCH: String containing 'print'
code = "print('example')"
documentation = "The print function outputs to stdout"

# SHOULD NOT MATCH: Proper logger usage
def process_data(data):
    logger.info(f"Processing {len(data)} items")
    result = [item * 2 for item in data]
    logger.debug(f"Result: {result}")
    return result

# SHOULD NOT MATCH: Rich console (a library, not built-in print)
# from rich.console import Console
# console = Console()
# console.print("Rich output")
