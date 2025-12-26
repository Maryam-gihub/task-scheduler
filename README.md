Task Scheduler (Queue-Based)
Project Description
This project is a simple task scheduler built using React that demonstrates how a Queue data structure (FIFO – First In, First Out) works in a real-life scenario.

Each task added to the scheduler represents an operation such as sending an email, uploading a file, or processing a message. Tasks are processed one at a time, strictly in the order they were added.


Features
Add new tasks to a queue

View tasks in FIFO order

Process tasks one by one

Only the first task can be processed at any time

Visual processing effect while a task is being handled

Tasks displayed in a tabular format with serial numbers


Logic Explanation (How It Works)
Tasks are stored in an array, which acts as a queue.

When a task is added, it is pushed to the end of the queue.

Processing always targets the first task (index 0).

While a task is processing:

A message like “Processing: Task Name…” is displayed.

Other tasks cannot be processed.

After processing:

The first task is removed using FIFO logic.

The next task becomes available for processing.

This ensures strict First In, First Out (FIFO) behavior.


Technologies Used
React

JavaScript

Tailwind CSS

Git & GitHub