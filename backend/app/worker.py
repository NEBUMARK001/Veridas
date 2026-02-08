# Mock worker for dev environment
class MockTask:
    def delay(self, *args, **kwargs):
        print(f"Mock task called with: {args} {kwargs}")
        return True

process_document = MockTask()
