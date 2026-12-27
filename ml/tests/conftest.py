"""
conftest.py — Isolate backend blockchain storage during pytest runs so tests
never append synthetic blocks to ml/data/blockchain.json.
"""

import os
import sys
import pytest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from blockchain import Blockchain as RealBlockchain
import backend


@pytest.fixture(autouse=True, scope="module")
def isolate_backend_blockchain(tmp_path_factory):
    """Redirect backend.Blockchain to an isolated temp directory per test module."""
    temp_dir = str(tmp_path_factory.mktemp("blockchain_test_data"))
    original_cls = backend.Blockchain
    backend.Blockchain = lambda: RealBlockchain(data_dir=temp_dir)
    try:
        yield
    finally:
        backend.Blockchain = original_cls
