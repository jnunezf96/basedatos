#!/usr/bin/env python3
import importlib.util
import json
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load_service():
    spec = importlib.util.spec_from_file_location("search_service", ROOT / "resources" / "search_service.py")
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


class StudySamplerParityTests(unittest.TestCase):
  def test_source_and_priority_filters_match(self):
    records = [
        {"record_id": "a", "Fuente": "A", "prio": 10},
        {"record_id": "b", "Fuente": "A", "prio": "10"},
        {"record_id": "c", "Fuente": "A", "prio": 11},
        {"record_id": "d", "Fuente": "A", "prio": ""},
        {"record_id": "e", "Fuente": "B", "prio": 1},
    ]
    service = load_service()
    backend = service.filter_study_records(records, ["A"], 10)
    script = """
const { filterStudyRecords } = require('./study-sampler.js');
const records = %s;
process.stdout.write(JSON.stringify(filterStudyRecords(records, { fuentes: ['A'], maxPrio: 10 })));
""" % json.dumps(records)
    browser = json.loads(subprocess.check_output(["node", "-e", script], cwd=ROOT, text=True))
    self.assertEqual([item["record_id"] for item in backend], ["a", "b"])
    self.assertEqual([item["record_id"] for item in browser], ["a", "b"])
    self.assertEqual(len(service.filter_study_records(records, ["A"], None)), 4)

  def test_browser_backend_sequence_parity(self):
    fixture = json.loads((ROOT / "resources" / "study_sampler_parity_fixture.json").read_text())
    service = load_service()
    backend = service.sample_study_items(**fixture)
    script = """
const fs = require('fs');
const { sampleStudyItems } = require('./study-sampler.js');
const fixture = JSON.parse(fs.readFileSync('./resources/study_sampler_parity_fixture.json', 'utf8'));
process.stdout.write(JSON.stringify(sampleStudyItems(fixture.items, fixture.k, fixture)));
"""
    browser = json.loads(subprocess.check_output(["node", "-e", script], cwd=ROOT, text=True))
    assert [item["id"] for item in backend] == [item["id"] for item in browser]


  def test_invalid_frequency_is_clamped_and_empty_request_is_safe(self):
    service = load_service()
    items = [{"id": "z", "freq": 0}, {"id": "y", "freq": None}]
    assert len(service.sample_study_items(items, 4, seed=42, alpha=0.5, smoothing=5)) == 4
    self.assertEqual(service.sample_study_items(items, 0), [])


if __name__ == "__main__":
    unittest.main()
